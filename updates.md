---
title: Updates
permalink: /updates.html
---

# Updates

What has changed in the app, on this website and in Shepherd Desktop.

{% for u in site.data.updates %}## {{ u.title }}

<p class="when">{{ u.date | date: "%B %-d, %Y" }} <span>{{ u.about }}</span></p>

{{ u.text }}

{% endfor %}
**What comes next?** See the [Roadmap](roadmap.md).
