title: Auto-type
description: Let the OmniVault desktop app type a username and password into another program, and know what it cannot check.
---
Auto-type is for programs that the browser extension cannot reach. For websites, use the [extension](fill.md), because it checks the address.

## Type a login

1. Click into the username field of the other program.
2. Open OmniVault and select the entry.
3. Check the window name next to **Type into**, then choose **Auto-type**.

The app enters the username, Tab and the password into the window that was active before OmniVault. The OmniVault window stays open behind it. If you called it up from the tray or it was minimized, it goes back there. The app asks before it types into a program for the first time, separately for each entry. For browsers, terminals, remote desktops and runtimes such as Java it asks every time.

> **Security:** the app cannot see which field is active. If another window comes to the front, typing stops, but a few characters can still end up there. In a browser the app sees only the page title, and a fake page can choose any title. Use the browser extension for websites, because it checks the address. Browsers that the app does not know are treated like ordinary programs.

## Options for an entry

Under **Options** next to an entry you can let auto-type press Enter at the end and remove confirmed programs. Enter is off by default, so that you can check where the text went before you send it.

## Where it works

Auto-type works on Windows and on Linux with X11. It is off with Wayland and on macOS, where the app cannot tell which window is active. It has not been tested on Windows yet.
