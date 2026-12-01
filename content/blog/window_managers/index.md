+++
title = "A quick trip through i3 and back"
description = "Do I really need a tiling window manager, or do I just want the street cred that comes from using one?"
date = 2024-05-15
draft = false
slug = "window_managers"
aliases = ["/window-managers/"]

[taxonomies]
categories = ["takes"]
tags = ["window managers", "gnome", "i3", "ubuntu"]

[extra]
comments = true
lang = "en"
image = "logo.png"
+++

On a warm Tuesday evening when I was playing around with a project that requires at least 6 windows open from different programs to run, I realized I needed a new way to deal with all the mess that comes with that. Which made me go down a small rabbit hole of shortcuts, GNOME workspaces, and finally tiling window managers.

![window bush](window_bush.png)

My lazy approach was first to use GNOME workspaces and split each window and any related programs (e.g. terminal running some commands or Chrome for googling some stuff) onto the same workspace I allotted to it, switching workspaces with GNOME's default key bindings `ctrl+alt+left/right arrow` (at least that's what they are on Ubuntu).

This looked something like this, which gave me some clarity while trying to navigate the window bush I have (yes that's what I call it):

<video autoplay loop muted playsinline controls>
  <source src="gliding.webm" type="video/webm">
</video>

After a while I realized that I was still doing a lot of manual work to get the windows to the right workspace and that I was still using the mouse a lot, which is not what I wanted. I wanted to be able to do everything with the keyboard. So I ended up experimenting with i3.

i3 is a tiling window manager that is very keyboard centric. It's a bit of a learning curve to get used to it, but once you get the hang of it, it's very powerful. At least that's what I understood from the internet. But after going through [Fawzan Fawzi's i3 setup guide](https://www.youtube.com/playlist?list=PL0rXAycsylvXxyPDT5kGQ5MiHcqrZWv69), I realized that it is way too complicated—especially given the fact that you have to set up the whole desktop environment from scratch and not just the interaction with the windows. This includes stuff like working with the Bluetooth manager on a command-line level, and setting up not only the desktop background but the command-line tool that is supposed to display it.

All of this led me to think about whether I really need it, or if I would be happy just finding a way to quickly switch between workspaces and windows in good old GNOME. I was actually happy with GNOME, but after my i3 journey I realized the ability to throw windows around with the keyboard and work across multiple workspaces could make working across multiple applications that much simpler.

Which led me to try out and see how easy it is to get the same functionality in GNOME. And I noticed that GNOME does actually have the ability to simply switch between workspaces, in a way that seems to be inspired by i3 (my guess).

![gnome_workspace_shortcuts](gnome_workspace_shortcuts.png)

The problem here is that it can only support up to 4 workspaces, which is not enough for me. So I went on a small hunt to find out how to switch to workspaces 5 and above, and found a solution that works for me. Namely, by following the post [Gnome 3 and switch to workspace 5 and above shortcut](https://www.hutsky.cz/blog/2021/05/gnome-3-and-switch-to-workspace-5-and-above-shortcut/), I found a setup that I can be very happy with, where it is easy to push non-essential windows to workspace 0 so they're well hidden, while still easily navigating back to any other workspace through `<super>+<number>` keybindings. The final result looked something like this:

![final setup](final.gif)

So in the end I realized that I don't really need a tiling window manager, but I do need a way to quickly switch between workspaces and windows. And I can get that in GNOME with a little bit of tweaking.




