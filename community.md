---
title: The community
permalink: /community.html
---

# The community

TorilMUD has been home to players since 1993, and many of them have built something for the rest of us. Here is where to find it, and who to thank.

We tested the links on {{ site.data.community.checked | date: "%B %-d, %Y" }}. Each one says what we found.

{% assign words = "open:Works|account:Needs an account|warning:Works, with a warning|unknown:We could not check|gone:No longer there" | split: "|" %}{% for g in site.data.community.groups %}## {{ g.name }}

{{ g.about }}

<ul class="links">
{% for i in g.items %}<li><p><a href="{% if i.url contains '://' %}{{ i.url }}{% else %}{{ i.url | relative_url }}{% endif %}">{{ i.title }}</a>{% if g.name != "From us" %} <span class="is {{ i.status }}">{% for w in words %}{% assign p = w | split: ":" %}{% if p[0] == i.status %}{{ p[1] }}{% endif %}{% endfor %}</span>{% endif %}</p><p>{{ i.text }}</p>{% if i.by or i.note %}<p class="by">{% if i.by %}By {{ i.by }}. {% endif %}{{ i.note }}</p>{% endif %}</li>
{% endfor %}</ul>

{% endfor %}## Is something missing?

Did we forget a map, misspell a name or send you to a dead end? [Tell us](help.md), and we will put it right. If you made something on this page and want it changed or removed, tell us that too.

Sojourn Shepherd is not affiliated with any of these sites. Their makers own their work, and we only point the way.
