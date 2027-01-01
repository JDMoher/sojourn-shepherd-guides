---
title: Install the app
permalink: /install.html
---

# Welcome, tester

{% assign j = site.data.join %}{% if j.invite %}You have a place, and we are glad you are here. Open this page on your Android phone or tablet, and use the Google account you gave us.

<p><a class="go" href="{{ j.invite }}">1. Accept the invitation</a></p>
<p><a class="go" href="{{ j.install }}">2. Install from Google Play</a></p>

## If it does not work

- **"App not available" or "Item not found":** you may be signed in to Google Play with another account. Tap your picture in Google Play to switch.
- **Still nothing?** New places can take a few hours to open. Try again later, then [write to us](mailto:{{ site.email }}?subject=I%20cannot%20install%20the%20app).
- **You do not have a place yet?** [Ask for one](join.md). The buttons work only for accounts that we have added.
{% else %}The test is not open yet. We will write to you when it is, and the two buttons you need will be here.

**No place yet?** [Ask for one](join.md).
{% endif %}
<div class="scan">{% include install-code.svg %}<p><strong>Reading this on a computer?</strong> Scan the code with your phone to open this page there.</p></div>

## Your first evening

1. [Make your account and your first hero](guides/account-and-first-hero.md).
2. [Follow the path through your first hour](guides/first-hour.md).
3. [Leave the Realm safely](guides/leave-safely.md), so that your hero is there tomorrow.

Then tell us where you got stuck. [For testers](testers.md) says how. Please keep the app installed for the whole test, even in weeks when you only play for ten minutes.
