## 6. Give each button its job
Shepherd Desktop already listens to the keyboard. So you tell Steam which key each button should press, once, and Steam remembers it.

1. In Gaming Mode, choose **Mudlet** in your library and press the **controller icon**.
2. Choose **Edit Layout**.
3. Pick a button on the left, and choose its key under **Keyboard**. The number pad has its own page, **Numpad**.
4. Copy the map below, or make your own.

<figure class="shot"><img src="{{ '/assets/steam-' | append: include.pic | append: '-buttons.svg' | relative_url }}" width="1000" height="{{ include.h }}" alt="A {{ include.name }} with our suggested key on every button. The tables below say the same." loading="lazy"><figcaption>Our suggestion. You are allowed to disagree with a wizard.</figcaption></figure>

### Your ten actions
The action bar at the bottom of the screen has ten buttons, F1 to F10. Each one gets a button in your hands.

| Action | Key | On the {{ include.short }} |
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

| What it does | Key | On the {{ include.short }} |
|---|---|---|
| North, south | Number pad 8, 2 | D-pad up, down |
| West, east | Number pad 4, 6 | D-pad left, right |
| Up | Number pad minus | Left stick up |
| Down, or run from a fight | Number pad plus | Left stick down |
| Go back one room | Number pad 0 | Left stick left |
| Look | Number pad 5 | Left stick right |

For the left stick, choose the behavior that makes it act as a **D-pad** first. Then each direction can have a key.

### Mouse and windows

| What it does | Key | On the {{ include.short }} |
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

1. Give a spare button that key, as in step 6.
2. In Mudlet, open **Toolbox**, then **Script editor**, then **Keys**.
3. Click **Add Key** and give it a name.
4. **Command:** what to send, with `;;` between the commands, such as `stand;;look`. The name of a Mudlet alias works here too.
5. Click **Grab New Key**, and press that button on the {{ include.short }}.
6. Click **Save Key**, then **Activate**, until the key has a green check mark in the list.

**Make this one first:** the command `stop` on F11, with F11 on **R3**, a press of the right stick. It ends anything Shepherd Desktop is doing for you.

**Out of buttons?** Set the left trackpad to a **Radial Menu**. It opens a ring of choices under your thumb, and each choice can press a key. It is a good home for number pad 1, 3, 7 and 9.

## If a button does nothing
- Click the line at the bottom of Mudlet once, and try again.
- In Shepherd Desktop's **Settings**, check that **Number pad walks, F1 to F10 press your buttons** is on.
- **The D-pad does not walk?** Make a key as in step 7, with the command `north`, and press the D-pad when Mudlet asks for the key. Do the same for the other ways.
- You can always click the same thing on the screen.
