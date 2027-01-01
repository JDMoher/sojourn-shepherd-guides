---
title: Become a tester
permalink: /join.html
---

# Play early, and help us shape it

Sojourn Shepherd is a modern way to play TorilMUD, a fantasy realm told in words, on your Android phone or tablet. It is free, and it has no ads. The test is for the Android app. [On a computer, a Steam Deck or a Steam Machine](#other-ways-to-play), you can start today.

{% assign j = site.data.join %}{% if j.stage == "live" and j.install %}<p><a class="go" href="{{ j.install }}">Get it on Google Play</a></p>{% else %}{% if j.invite %}The test is open, and the group is small. Ask for a place, and we will write to you with your invitation.{% else %}Testing with players starts soon, and the first group is small. Ask for a place, and we will write to you when it begins.{% endif %}

<p><a class="go" href="mailto:{{ site.email }}?subject=I%20want%20to%20be%20a%20tester&amp;body=Hello%2C%0A%0AI%20would%20like%20to%20test%20Sojourn%20Shepherd.%0A%0AThe%20Google%20account%20on%20my%20Android%20device%3A%20%0AMy%20phone%20or%20tablet%3A%20%0AHave%20I%20played%20a%20text%20game%20before%3A%20%0A">Ask to be a tester</a></p>

The button opens your email. If it does not, write to **{{ site.email }}** and tell us the Google account on your Android device. We use it only to invite you.

**Already have a place?** [Install the app](install.md).{% endif %}

<div class="scan">{% include join-code.svg %}<p><strong>Reading this on a computer?</strong> Scan the code with your phone to open this page there.</p></div>

## What you need

You can read, and you can tap a button. We know, because you got this far. Beyond that:

- An Android phone or tablet. There is no iPhone version.
- The Google account you use on it.
- About 30 days with the app installed, and ten minutes of play a week.

## What you do

Play, and tell us what you liked, what confused you and what you missed. [For testers](testers.md) has the details. You do not need to know the game.

## Other ways to play

{% include play.html %}

## Curious first?

- [What is a text adventure?](guides/what-is-a-text-adventure.md)
- [Walk around the map](map.md)
