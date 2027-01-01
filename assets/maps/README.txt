Map files for the Shepherd Map page, one file per zone.

These map files are made from the map in NyyLIB, by Nyyr and contributors:
https://github.com/Nyyrazzilyss/NyyLIB
They are free software under the GNU General Public License, version 2. The full
license is in LICENSE.txt in this folder. You may copy, change and share the map
files under that license. They come with no warranty.

Changed by Mountain Notch Studios, January 1, 2027:
- split into one file per zone, with empty space between rooms made smaller
- staff zones, test zones and guild houses left out
- room descriptions, notes and door words left out
- ways that need a special command left out
- each room given a kind (street, house, water and so on) for drawing
- some zone names tidied

Format: name, home (the room to start in), rooms [name, x, y, level, kind, mark],
ways (one list per room: direction to room), out [room, direction, zone, room].
Rooms are counted from 0. Lists of all zones: _data/zones.json in the repository.

The license covers the map files in this folder. The rest of the site is
separate work by Mountain Notch Studios.
