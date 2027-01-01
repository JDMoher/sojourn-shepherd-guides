---
title: Roadmap
permalink: /roadmap.html
---

# Roadmap

Where we are going, in order. We do not give dates, and plans can change when testers show us something better. Even wizards are late sometimes.

{% for part in site.data.roadmap %}## {{ part.name }}

{{ part.about }}.

{% for i in part.items %}- **{{ i.title }}.** {{ i.text }}
{% endfor %}
{% endfor %}
## Your idea

Is something missing? [Tell us your idea](help.md#i-have-an-idea). We read each one.
