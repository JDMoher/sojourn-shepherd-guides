---
title: Shepherd Desktop
permalink: /desktop.html
---

# Shepherd Desktop

The same Realm with more room around it, and a proper chair. Shepherd Desktop puts pictures, maps and buttons around the game's text on your computer.

{% include screen.svg %}

*A drawing of the idea. The real windows look different, and you can move each one.*

## What it does

- **See who is here.** Each creature has a plate with its health and what you know about it.
- **Walk with one click.** Click a room on the map, and your hero goes there.
- **Use your powers as buttons.** Round pictures show what is ready and what you just used.
- **Know before you fight.** You get a warning when a creature has a protection, and what it means.
- **Keep your quest notes.** What people tell you is saved on your computer.
- **Play your way.** Show more or less, and choose a layout for exploring, following a group or leading one.

## Download

{% if site.data.desktop.download %}<p><a class="go" href="{{ site.data.desktop.download }}">Download Shepherd Desktop {{ site.data.desktop.version }}</a></p>{% else %}> **Built, and being tested.** We are playing with it in the real game and fixing what we find. The download button will be here next.{% endif %}

**What you will need:** a computer, a free TorilMUD account, and [Mudlet](https://www.mudlet.org/download/). Mudlet is a free program for playing text games on Windows, macOS and Linux. Shepherd Desktop is an add-on for it. You can install Mudlet today.

## Guides

{% for g in site.data.desktop.guides %}- {% if g.url %}**[{{ g.title }}]({{ g.url | relative_url }})**{% else %}**{{ g.title }}** (being written){% endif %}<br>{{ g.about }}
{% endfor %}
**New to the game?** Start with [Your account and your first hero](guides/account-and-first-hero.md). It is the same on a phone and a computer.

## Tell us what you would want

What would make you play on a computer? What is missing above? [Tell us](testers.md).
