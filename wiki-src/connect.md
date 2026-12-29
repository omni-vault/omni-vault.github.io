title: Connect app and extension
description: Connect the OmniVault extension with the desktop app, fill logins from the app in your browser, and know what the browser gets.
---
Once connected, the extension can fill logins from the accounts in the app. The accounts stay in the app: you pick and confirm each login in a window of the app, and before that the browser learns nothing about your entries.

The connection is optional. Accounts you added to the extension itself keep working as before, with or without the app.

## Connect them

You need both on the same computer.

1. In the app, unlock OmniVault and open **Settings → Browsers**. Choose **Set up** next to your browser, then **Connect a browser**.
2. In the extension, open **Settings → Desktop app** and choose **Connect with the app …**, then **Connect**. Your browser may ask whether OmniVault may communicate with programs on your computer.
3. Both show a six-digit code. If the codes are the same, choose **Same code** in both.
4. In the app, choose the accounts this browser may use. None are chosen at first.

You have two minutes to finish. If the browser does not find the app, restart the browser.

> **Security:** if the codes differ, another program is between the browser and the app. Choose **The codes differ** in that case.

## Fill a login from the app

1. Open the sign-in page. In the extension, choose **Login from app …** above the list. The list inside a login field has the same entry at its end. The shortcut and the right-click menu also ask the app if the extension has no matching login.
2. A window of the app shows the address of the page and the logins that fit it. Pick one, or search for another.
3. Choose **Fill in**.

If the app is locked, you unlock it first. If only the account you need is locked, choose **Sign in …** next to it. Until the app locks again, the same login goes to the same address without another question. Entries that ask for the master password always ask.

> **Security:** compare the address in the window with the page you want to sign in to, and confirm only what you started yourself. The window warns you when an entry belongs to another address, when the form comes from another website and when the page is not encrypted. Such a page may be a fake that wants your password.

One-time codes and passkeys from the app are not available in the browser yet, and the extension cannot save new logins to the app.

### Store the address in the entry

If an entry has no address, the window can store the address of the page in it. If the address of a service has changed, open **Has the address of this service changed?** and add the new one. The addresses stored so far stay.

> **Security:** afterwards the window no longer warns you on this address. Add it only if you are sure that the page belongs to the same service.

## Lock and open the app from the browser

The bar above the list shows whether the app is unlocked. From there you can open its window and lock it.

## What the browser gets

| | |
|---|---|
| Before you confirm | Whether the app is locked. No entries, no account names. |
| After you confirm | The one login you chose. The extension does not store it. |
| Never | Master passwords, keys or lists of your entries |

Everything between the two is encrypted, and each side proves that it is the one you connected.

> **Security:** the connection cannot protect you from malicious software in your user account while the app is unlocked. A website or a manipulated extension can also read a login that you confirmed for it.

## Disconnect

Choose **Disconnect** under **Settings → Desktop app** in the extension. Then also remove the browser in the app under **Settings → Browsers**.

> **Security:** disconnect a browser you no longer use, and any browser whose request you did not start yourself.

## If it does not work

| Message in the extension | What to do |
|---|---|
| "The browser does not find the desktop app" | Set up the browser in the app under **Settings → Browsers** and restart the browser |
| "The helper of the desktop app does not answer" | Quit the app, start the newest version, then restart the browser |
| "The desktop app no longer knows this browser" | Disconnect in the extension and connect again |

If only accounts other than Bitwarden and Vaultwarden were open in the app when you connected, the connection lasts until you close the app.
