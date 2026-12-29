title: Troubleshooting
description: Fixes for common OmniVault problems with signing in, filling, passkeys, the local helper and KeePassXC.
---
Most of this page is about the browser extension. For the connection to the desktop app, see [Connect app and extension](connect.md#if-it-does-not-work).

## Signing in

### "Too many requests"

Your server limits sign-in attempts for a while. Wait about a minute and try again.

### "The server asks for a captcha"

Sign in once in the web vault in the same browser, then try again in OmniVault.

### "Your account only uses two-step methods OmniVault doesn't support"

Sign in with your [API key](bitwarden.md#two-step-login) instead.

### "Can't reach the server"

Check the address in the account settings and open it in a tab. If your browser warns about the certificate there, OmniVault cannot connect either. Also check that OmniVault still has permission to access that address.

### Passbolt keeps asking for the code

See [Second factor](passbolt.md#second-factor).

### The PIN is not offered

The PIN and device unlock reopen accounts only after OmniVault has locked all of them together. After a browser restart, or if you locked a single account, you need your master password.

## Websites, filling and passkeys

### "No login form found on this page"

The form may be embedded from another site, which OmniVault can reach only with [access to websites](fill.md#login-forms-inside-other-pages). Some sites also show the password field only after the username. Fill again when it appears.

### The shortcut does nothing

Another program or extension may use the same keys. Look under **Settings → Keyboard shortcuts** to see what is active.

### The button, the save prompt or passkeys do not appear

Reload the page. Pages that were open when you turned the feature on do not have it yet. OmniVault cannot work on browser pages, such as settings, or on the extension stores.

### "The form is covered or invisible"

OmniVault does not fill forms you cannot see. Close cookie banners or other overlays and try again.

### The browser's passkey dialog appears instead of OmniVault

Either no unlocked or known account has a passkey for this site, or the website feature is off. Passkeys need a Bitwarden or Vaultwarden account.

## The local helper

| Message | What to do |
|---|---|
| "The OmniVault helper app isn't installed" | Run `python3 install.py`. For your own build, add `--chrome-id` with the correct ID |
| "The OmniVault helper app is out of date" | Download the [latest helper](helper.md#update-or-remove-the-helper) and run `python3 install.py` again |
| "… isn't installed" or "… wasn't found" | Install the manager's program, or [tell the helper where it is](helper.md#if-the-program-is-not-found) |
| The account stays locked | Sign in in a terminal, such as with `op signin` or `lpass login`, or unlock your GnuPG key |
| "Dashlane: the vault is locked" | See [Dashlane](helper.md#dashlane) |
| "The pass-cli session is locked with a PIN" | Run `pass-cli session unlock` in a terminal |
| "Your account is not yet allowed to use our CLI" | Proton has not enabled the program for your plan |

If your browser was installed as a Snap or Flatpak package, its sandbox may stop it from starting programs on your computer. Try a browser from your distribution's regular packages or from its vendor.

## KeePassXC

| Message | What to do |
|---|---|
| "KeePassXC doesn't allow listing the items" | Turn on *Allow keepassxc-proxy to list all entries* under *Settings → Browser Integration → Advanced* in KeePassXC |
| "KeePassXC: The database is locked" | Unlock the database in KeePassXC |
| "KeePassXC doesn't recognize this connection (anymore)" | Edit the account in OmniVault and connect again |
| "KeePassXC isn't responding" | Look for a question waiting in the KeePassXC window |

## The desktop app

| Problem | What to do |
|---|---|
| Bitwarden sign-in is refused because of the key derivation | Raise the settings in the web vault. [Why](desktop-accounts.md#bitwarden-sign-in) |
| Auto-type is not available | It does not work with Wayland or on macOS. See [Where it works](desktop-autotype.md#where-it-works) |
| Windows Hello cannot be used after a restart | See [Also after a restart](desktop-unlock.md#also-after-a-restart) |
| The browser does not find the app | See [Connect app and extension](connect.md#if-it-does-not-work) |

## Still stuck

[Report the problem](contribute.md#report-a-problem) with your operating system, your browser, the version of the extension from **Settings → About** or of the app, and the exact message. Leave out passwords, codes and entry names.
