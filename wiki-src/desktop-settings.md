title: Security settings of the app
nav: Security settings
description: The security settings of the OmniVault desktop app, their defaults, and the questions it asks when something has changed.
---
## Settings

| Setting | Default | What to consider |
|---|---|---|
| Lock the vault after | 5 minutes | Until then, anyone at your computer can open and copy your passwords. |
| Also lock when the screen is locked or the computer was asleep | On | On some Linux systems the app cannot notice a locked screen. The settings then say so. |
| Ask for the master passwords again after | Off | Ends the session even while you are working, and also with a PIN, Windows Hello or after a restart. |
| Clear the clipboard after | 30 seconds | Until then, other programs can read what you copied. |
| Turn off copying to the clipboard | Off | Protects against programs that read the clipboard. You then enter passwords with auto-type or by hand. On Linux with X11, text you select in an input field can still be read. |
| Keep the window out of screenshots, recordings and shared screens | On | Not available on Linux. It does not help against a camera or a program with administrator rights. |
| Delete offline copies not renewed for | Never | Whoever steals a copy can try master passwords without limit. |

> **Security:** copied values can be read by other programs until they are cleared. The app asks Windows and Linux clipboard managers not to keep them, but programs can ignore that.

[PIN and Windows Hello](desktop-unlock.md) and [connected browsers](connect.md) are set up in the same window.

## How the settings are protected

The app stores these settings, the server addresses you confirmed, your answers to security questions, the permissions for auto-type and browsers, and your mirror rules encrypted and signed. The key that signs them is protected by your Bitwarden or Vaultwarden accounts. A second key, which can only read them, is in the Windows Credential Manager or the Linux keyring, so that your settings apply from the start.

Without such an account, the signing key itself is in the keyring. If there is no usable keyring either, the settings are not encrypted, and the app says so there.

As long as the app cannot read the settings, strict ones apply: it locks after 5 minutes at the latest, copies nothing, and nothing counts as confirmed.

If the settings are missing or were changed, the app shows them after unlocking under **Check your security settings**. Choose **These are my settings** only if they are the ones you chose, otherwise **Use strict settings**. The question is also normal after you changed the encryption key of your Bitwarden account.

> **Security:** this shows you changes by other programs. It does not stop malicious software written against OmniVault in your user account.

## Updates

At the first start the app asks how it should be updated. Nothing is preselected, and you can change the answer in the settings:

| Choice | What happens |
|---|---|
| Automatically in the background | Looks for a new version after each start and once a day, loads it and installs it at the next start or while the app is locked and not in use. |
| Only tell me | Looks just as often and shows new versions. You install each one with a click. |
| Do not look for updates | Never looks by itself. *Check now* still works. |

If the app is installed for all users, Windows asks for administrator rights before an update is installed.

The app installs only updates with a valid signature, and never an older version. It asks GitHub, which sees your IP address and the program name "OmniVault-Desktop", but nothing about your accounts.

> **Security:** without updates, known security holes stay open. If you turn the search off, look for new versions yourself. The settings warn you if no check has succeeded for 30 days.

## Questions about changes

The app stops and asks when something is new or has changed:

- a server without encryption (`http://`)
- the server address of a saved account, if the app has not confirmed it and cannot check it with the offline copy. Bitwarden's own servers need no question
- a weaker key derivation than last time
- a new or changed external program, such as `gpg` or `op`
- a new or changed key of a Passbolt recipient

It remembers your answer for exactly this case. Only the action that needs the answer waits.

> **Security:** if you did not expect the change, refuse and find out why.
