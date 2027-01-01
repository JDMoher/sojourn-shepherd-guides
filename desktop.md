---
title: Shepherd Desktop
permalink: /desktop.html
---

# Shepherd Desktop

The same Realm with more room around it, and a proper chair. Shepherd Desktop puts pictures, maps and buttons around the game's text on your computer.

<img src="{{ '/assets/shepherd-desktop.jpg' | relative_url }}" width="1600" height="858" alt="Shepherd Desktop in Mudlet: the game's text on the left, and windows for the room, creatures, map, compass, health and powers on the right" style="width:100%;height:auto">

*The real windows, in a practice town we made up for testing. You can move each one.*

## What it does

- **See who is here.** Each creature has a plate with its health and what you know about it.
- **Walk with one click.** Click a room on the map, and your hero goes there.
- **Use your powers as buttons.** Round pictures show what is ready and what you just used.
- **Know before you fight.** You get a warning when a creature has a protection, and what it means.
- **Keep your quest notes.** What people tell you is saved on your computer.
- **Play your way.** Show more or less, and choose a layout for exploring, following a group or leading one.

## Download

<p><a class="go" href="{{ site.data.desktop.download | relative_url }}" download>Download Shepherd Desktop {{ site.data.desktop.version }}</a></p>

> **Early version.** It works in our tests, and we are still trying it in the real game. Expect a few rough edges, and [tell us](help.md) about them.

**First time?** [Set up Shepherd Desktop](guides/set-up-shepherd-desktop.md) takes you through it, one step at a time. On a Steam Deck or Steam Machine? [Start with Sojourn Steam Shepherd](steam.md).

**What you will need:** a computer, a free TorilMUD account, and [Mudlet](https://www.mudlet.org/download/). Mudlet is a free program for playing text games on Windows, macOS and Linux. Shepherd Desktop is an add-on for it.

## Guides

{% for g in site.data.desktop.guides %}- {% if g.url %}**[{{ g.title }}]({{ g.url | relative_url }})**{% else %}**{{ g.title }}** (being written){% endif %}<br>{{ g.about }}
{% endfor %}
**New to the game?** Start with [Your account and your first hero](guides/account-and-first-hero.md). It is the same on a phone and a computer.

## Tell us what you would want

What would make you play on a computer? What is missing above? [Tell us](testers.md).
