# Play on a Steam Deck

A Steam Deck is a small Linux computer with a controller built in, so it runs the same Mudlet and the same Shepherd Desktop as any other computer. Nothing needs converting. Set aside about half an hour, and have a free TorilMUD account ready. No account yet? [Make one first](account-and-first-hero.md).

{% include shot.html src="desktop-steam-deck.jpg" w=1280 h=788 alt="Shepherd Desktop at the size of a Steam Deck screen: the game's text on the left, and the room, creatures, QuickMap, health and powers on the right" text="Shepherd Desktop at the size of the Deck's screen, in our practice town. Every window fits." %}

> **Be one of the first.** We tried this on a Linux computer set to the Deck's screen size, not yet on a real Deck. If a step looks different on yours, [tell us](../help.md).

## 1. Go to Desktop Mode
1. Press the **STEAM** button.
2. Choose **Power**, then **Switch to Desktop**.

The right trackpad moves the pointer, and the right trigger clicks. To type, press **STEAM** and **X** together for the keyboard. A real keyboard makes this part quicker, if you have one.

## 2. Install Mudlet
Mudlet is a free program for playing text games.

1. Open a web browser and go to [mudlet.org/download](https://www.mudlet.org/download/).
2. Download the **Linux** version. The file's name ends in `.AppImage.tar`.
3. Open **Dolphin**, the file manager, and go to **Downloads**.
4. Right-click the file and extract it. You get a file called **Mudlet.AppImage**. That one file is the whole program.
5. Move **Mudlet.AppImage** to a place where it can stay, such as your **Home** folder.
6. Double-click it. If you are asked whether to run it, say yes.

**Nothing happens?** Right-click the file and choose **Properties**, then **Permissions**. Allow it to run as a program, and try again.

## 3. Make a profile for the game
A profile keeps the address, your settings and your map together.

1. In Mudlet's list of games, click **New**.
2. **Profile name:** anything, such as `Toril`.
3. **Server address:** `torilmud.org`
4. **Port:** `9999`
5. Click **Connect**.

> Use a password for the game that you use nowhere else. The connection is not encrypted.

## 4. Put Shepherd Desktop into Mudlet
1. In the Deck's browser, [download Shepherd Desktop {{ site.data.desktop.version }}]({{ site.data.desktop.download | relative_url }}). Do not open the file, just keep it.
2. In Mudlet, open **Toolbox**, then **Package Manager**.
3. Click **Install**, go to **Downloads**, and choose the file.

The windows appear, and Setup asks how you arrive. Log in, and they fill up as the game sends its text.

You can stop here and play in Desktop Mode. The next two steps put the Realm in your Steam library, next to everything else you meant to finish.

## 5. Add Mudlet to your Steam library
1. Close Mudlet, and open **Steam** on the desktop.
2. Click **Add a Game** at the bottom left, then **Add a Non-Steam Game**.
3. Click **Browse** and choose **Mudlet.AppImage**. If you do not see it, show all files.
4. Click **Add Selected Programs**.
5. Double-click **Return to Gaming Mode** on the desktop.

Mudlet is now in your library, under **Non-Steam**. It does not need Proton, Steam's helper for Windows games, so leave that off.

## 6. Give each button its job
Shepherd Desktop already listens to the keyboard. So you tell the Deck which key each of its buttons should press, once, and Steam remembers it.

1. In Gaming Mode, choose **Mudlet** in your library and press the **controller icon**.
2. Choose **Edit Layout**.
3. Pick a button on the left, and choose its key under **Keyboard**. The number pad has its own page, **Numpad**.
4. Copy the map below, or make your own.

<figure class="shot"><img src="{{ '/assets/steam-deck-buttons.svg' | relative_url }}" width="1000" height="470" alt="A Steam Deck with our suggested key on every button. The tables below say the same." loading="lazy"><figcaption>Our suggestion. You are allowed to disagree with a wizard.</figcaption></figure>

### Your ten actions
The action bar at the bottom of the screen has ten buttons, F1 to F10. Each one gets a button on the Deck.

| Action | Key | On the Deck |
|---|---|---|
| 1 | F1 | A |
| 2 | F2 | B |
| 3 | F3 | X |
| 4 | F4 | Y |
| 5 | F5 | L1 |
| 6 | F6 | R1 |
| 7 | F7 | L4, on the back |
| 8 | F8 | R4, on the back |
| 9 | F9 | L5, on the back |
| 10 | F10 | R5, on the back |

Put what you use most in a fight on 1 to 6, where your fingers already are. To change what an action does, right-click it on the screen.

### Movement

| What it does | Key | On the Deck |
|---|---|---|
| North, south | Number pad 8, 2 | D-pad up, down |
| West, east | Number pad 4, 6 | D-pad left, right |
| Up | Number pad minus | Left stick up |
| Down, or run from a fight | Number pad plus | Left stick down |
| Go back one room | Number pad 0 | Left stick left |
| Look | Number pad 5 | Left stick right |

For the left stick, choose the behavior that makes it act as a **D-pad** first. Then each direction can have a key.

### Mouse and windows

| What it does | Key | On the Deck |
|---|---|---|
| Move the pointer | Mouse | Right trackpad |
| Click | Left click | R2 |
| Right-click | Right click | L2 |
| Close a window | Escape | View, the small button on the left |
| Send what you typed | Enter | Menu, the small button on the right |

## 7. Add your own commands
**One command on an action button.** Type this at the bottom of Mudlet. The number is the action, then its name, then what it sends:

`button 10 Heal me = cast 'cure light' me`

Press R5 and your hero casts it. `button 10 clear` puts the old one back.

**Several commands on one button.** Use a key that Shepherd Desktop leaves free: F11, or number pad 1, 3, 7 and 9.

1. Give a spare Deck button that key, as in step 6.
2. In Mudlet, open **Toolbox**, then **Script editor**, then **Keys**.
3. Click **Add Key** and give it a name.
4. **Command:** what to send, with `;;` between the commands, such as `stand;;look`. The name of a Mudlet alias works here too.
5. Click **Grab New Key**, and press the Deck button.
6. Click **Save Key**, then **Activate**, until the key has a green check mark in the list.

**Make this one first:** the command `stop` on F11, with F11 on **R3**, a press of the right stick. It ends anything Shepherd Desktop is doing for you.

**Out of buttons?** Set the left trackpad to a **Radial Menu**. It opens a ring of choices under your thumb, and each choice can press a key. It is a good home for number pad 1, 3, 7 and 9.

## If a button does nothing
- Click the line at the bottom of Mudlet once, and try again.
- In Shepherd Desktop's **Settings**, check that **Number pad walks, F1 to F10 press your buttons** is on.
- **The D-pad does not walk?** Make a key as in step 7, with the command `north`, and press the D-pad when Mudlet asks for the key. Do the same for the other ways.
- You can always click the same thing on the screen.

## Good to know
- **Typing:** **STEAM** and **X** opens the keyboard here too. Click the line at the bottom of Mudlet first.
- **Small text:** on the Deck's own screen some labels are small. A TV or monitor helps.
- **Before you put the Deck to sleep:** it can lose its connection. [Leave the Realm safely](leave-safely.md) first.
- **A newer version:** the steps are the same as [on any computer](set-up-shepherd-desktop.md#get-a-newer-version).

Steam Deck and Steam belong to Valve. We are not connected with them.

**Next:** [Your first evening on a computer](desktop-first-evening.md)
