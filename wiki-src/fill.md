title: Find and fill logins
description: Search all accounts, fill logins from the popup, a keyboard shortcut or a button in the login field, and save new logins.
---
## Find an entry

Click the OmniVault icon or press `Alt+Shift+O`. Logins for the website you are on come first. Type to search by name, username, website, folder or account across all unlocked accounts.

From the list you can copy the username, the password and the current one-time code with one click. OmniVault clears copied values from the clipboard after 30 seconds.

> **Security:** other programs can read the clipboard while a password is on it. Clipboard histories and clipboards synced between devices may keep it after OmniVault has cleared it. Fill logins where you can, and turn those features off or exclude your browser from them.

If you want OmniVault to stay open next to the page, use the sidebar button at the top. You can also open it in its own window.

## Fill a login

There are four ways:

- **Popup:** click **Fill** next to the entry.
- **Keyboard:** press `Ctrl+Shift+L`, or `⌘+Shift+L` on a Mac.
- **Right-click:** choose **Fill with OmniVault** on the page or in a field.
- **In the login field:** turn on **Show an OmniVault button in login fields** in the settings, then pick a login from the button.

OmniVault never fills anything until you ask it to. An entry matches a website if it has the same main domain: a login for `example.com` also matches `login.example.com`, but not `example.org`. If you choose an entry that does not match the page, OmniVault asks first.

You can [change the keyboard shortcuts](settings.md#keyboard-shortcuts).

> **Security:** all addresses under one main domain count as the same site. If strangers can run pages under a domain you use, check the address before you fill. When OmniVault asks because the address does not match, treat it as a possible phishing page unless you know why.

## Turn on the website features

Three features need access to the websites you visit and are off until you turn them on under **Settings → On websites**:

- the OmniVault button in login fields
- the offer to save new logins and updated passwords
- [passkeys](passkeys.md)

Your browser asks for the permission when you turn on the first one. Reload pages that were already open.

> **Security:** this permission lets OmniVault run a small script on every page you visit. The script looks for login forms and gets a login only after you pick one. If you prefer to avoid that, leave the three features off and fill from the popup, by shortcut or by right-click.

When you sign in somewhere with a new login or a changed password, OmniVault then asks **Save login?** or **Update password?**. You choose the account. **Never for this site** stops the question for that website.

## Login forms inside other pages

Some sites embed the login or payment form of another site. OmniVault treats such a form as part of *its own* site, not of the page around it. If the two belong to different sites, OmniVault shows both and asks once whether to fill. Hidden or covered forms are never filled.

If OmniVault does not find an embedded form, it probably has no access to websites. Turning on one of the website features fixes that.

> **Security:** confirm only if you expect to sign in to the embedded site on this page. OmniVault remembers your answer for that pair of sites. **Forget** in the settings makes it ask again.

## One-time codes

If an entry holds a one-time code (TOTP), OmniVault shows the current code with its remaining time. With **Copy the verification code (TOTP) after filling in a login** in the settings, the code is on your clipboard as soon as the login is filled. The same [clipboard risks](#find-an-entry) apply to it.
