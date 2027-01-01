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
1. In the same browser, [download Shepherd Desktop {{ site.data.desktop.version }}]({{ site.data.desktop.download | relative_url }}). Do not open the file, just keep it.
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
