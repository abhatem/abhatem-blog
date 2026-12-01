// Based on Zola's docs search.js, with prefix matching, state reset, and empty-state fixes.

function debounce(func, wait) {
  var timeout;
  return function () {
    var context = this;
    var args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(function () {
      timeout = null;
      func.apply(context, args);
    }, wait);
  };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function makeTeaser(body, terms) {
  var TERM_WEIGHT = 40;
  var NORMAL_WORD_WEIGHT = 2;
  var FIRST_WORD_WEIGHT = 8;
  var TEASER_MAX_WORDS = 26;

  var stemmedTerms = terms
    .filter(function (w) { return w.length > 0; })
    .map(function (w) { return elasticlunr.stemmer(w.toLowerCase()); });

  var termFound = false;
  var index = 0;
  var weighted = [];
  var sentences = body.toLowerCase().split(". ");

  for (var i = 0; i < sentences.length; i++) {
    var words = sentences[i].split(" ");
    var value = FIRST_WORD_WEIGHT;

    for (var j = 0; j < words.length; j++) {
      var word = words[j];
      if (word.length > 0) {
        for (var k = 0; k < stemmedTerms.length; k++) {
          if (elasticlunr.stemmer(word).startsWith(stemmedTerms[k])) {
            value = TERM_WEIGHT;
            termFound = true;
          }
        }
        weighted.push([word, value, index]);
        value = NORMAL_WORD_WEIGHT;
      }
      index += word.length + 1;
    }
    index += 1;
  }

  if (weighted.length === 0) {
    return escapeHtml(body);
  }

  var windowWeights = [];
  var windowSize = Math.min(weighted.length, TEASER_MAX_WORDS);
  var curSum = 0;
  for (var i = 0; i < windowSize; i++) {
    curSum += weighted[i][1];
  }
  windowWeights.push(curSum);

  for (var i = 0; i < weighted.length - windowSize; i++) {
    curSum -= weighted[i][1];
    curSum += weighted[i + windowSize][1];
    windowWeights.push(curSum);
  }

  var maxSumIndex = 0;
  if (termFound) {
    var maxFound = 0;
    for (var i = windowWeights.length - 1; i >= 0; i--) {
      if (windowWeights[i] > maxFound) {
        maxFound = windowWeights[i];
        maxSumIndex = i;
      }
    }
  }

  var teaser = [];
  var startIndex = weighted[maxSumIndex][2];
  for (var i = maxSumIndex; i < maxSumIndex + windowSize; i++) {
    var w = weighted[i];
    if (startIndex < w[2]) {
      teaser.push(escapeHtml(body.substring(startIndex, w[2])));
      startIndex = w[2];
    }
    if (w[1] === TERM_WEIGHT) {
      teaser.push("<b>");
    }
    startIndex = w[2] + w[0].length;
    teaser.push(escapeHtml(body.substring(w[2], startIndex)));
    if (w[1] === TERM_WEIGHT) {
      teaser.push("</b>");
    }
  }
  teaser.push("&hellip;");
  return teaser.join("");
}

function formatSearchResultItem(item, terms) {
  return (
    '<div class="search-results__item">' +
    '<a class="search-results__link" href="' + escapeHtml(item.ref) + '">' + escapeHtml(item.doc.title) + "</a>" +
    '<div class="search-results__teaser">' + makeTeaser(item.doc.body || "", terms) + "</div>" +
    "</div>"
  );
}

function initSearch() {
  var $searchForm = document.getElementById("search-form");
  var $searchInput = document.getElementById("search");
  var $searchResults = document.querySelector(".search-results");
  var $searchResultsItems = document.querySelector(".search-results__items");
  var MAX_ITEMS = 10;

  if (!$searchInput || !$searchResults || !$searchResultsItems) {
    return;
  }
  if (typeof elasticlunr === "undefined" || typeof window.searchIndex === "undefined") {
    return;
  }

  if ($searchForm) {
    $searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  var options = {
    bool: "AND",
    expand: true,
    fields: {
      title: { boost: 2 },
      body: { boost: 1 }
    }
  };

  var currentTerm = "";
  var index = elasticlunr.Index.load(window.searchIndex);

  var runSearch = debounce(function () {
    var term = $searchInput.value.trim();
    if (term === currentTerm || !index) {
      return;
    }
    currentTerm = term;
    $searchResultsItems.innerHTML = "";

    if (term === "") {
      $searchResults.style.display = "none";
      return;
    }

    var results = index.search(term, options);
    $searchResults.style.display = "block";

    if (results.length === 0) {
      var empty = document.createElement("li");
      empty.className = "search-results__empty";
      empty.textContent = 'No results for "' + term + '".';
      $searchResultsItems.appendChild(empty);
      return;
    }

    var terms = term.split(/\s+/);
    for (var i = 0; i < Math.min(results.length, MAX_ITEMS); i++) {
      var item = document.createElement("li");
      item.innerHTML = formatSearchResultItem(results[i], terms);
      $searchResultsItems.appendChild(item);
    }
  }, 150);

  $searchInput.addEventListener("input", runSearch);
  $searchInput.addEventListener("keyup", runSearch);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSearch);
} else {
  initSearch();
}
