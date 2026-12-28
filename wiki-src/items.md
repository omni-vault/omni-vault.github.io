title: Create and edit entries
description: Create logins, notes, cards and identities in OmniVault, generate passwords and usernames, and add one-time codes.
---
## Create an entry

Click the plus sign (**New**) and choose **New login**, **New note**, **New card** or **New identity**. Choose the account it belongs to. OmniVault offers only what that account can store, so the choices differ between [password managers](managers.md#what-works-with-each-manager).

**New sample identity** fills in made-up details with an `example.com` address, for forms that do not need your real ones.

## Edit an entry

Open the entry and choose **Edit**. If you change the account while editing, OmniVault offers **Save and move** or **Save and copy** and tells you what the other account cannot store.

If the entry was changed elsewhere in the meantime, most managers let OmniVault notice this, and it asks you to sync first. With pass, gopass and KeePassXC, the last change wins.

## Generate passwords and usernames

The dice at the top opens the **Password generator**. It creates:

- **Passwords** with the length and characters you choose, optionally without look-alikes such as I, l, 1, O and 0
- **Passphrases** of 3 to 20 random words
- **PINs**
- **Usernames:** a random word, a plus address (`name+random@example.org`) or an address at your own catch-all domain

Everything is generated on your computer. The last ten passwords, passphrases and PINs stay available until the browser closes, in case a website did not accept one. They are kept in memory, and anyone using your unlocked browser can see them there.

In the editor, the dice next to the username and password use the same settings. To insert a new password straight into a web page, right-click the field and choose **Insert strong password (OmniVault)**.

## Add a one-time code

You can store the secret of an authenticator app in a login and let OmniVault show the codes:

1. Open the page with the QR code, then open OmniVault from the toolbar.
2. Edit the login and click **Scan QR code on the page**.
3. Save.

OmniVault takes one screenshot of the visible part of the tab, reads the code and discards the picture. If the website shows a text key instead, paste it into the field.

> **Security:** keeping the password and the one-time code in the same place is convenient, but anyone who gets into that vault has both. For your most important accounts, consider keeping the code in a separate app.
