title: The local helper
nav: Local helper: pass, 1Password and others
description: Set up the OmniVault helper for pass, gopass, 1Password, LastPass, Dashlane and Proton Pass.
---
pass, gopass, 1Password, LastPass, Dashlane and Proton Pass have no server interface that OmniVault could use, but each has a command-line program. A small helper on your computer connects OmniVault to that program.

The helper needs Python 3.8 or later and nothing else. It does not include any of the programs: you install them and sign in to them yourself, so OmniVault never sees your master password for these managers.

> **Security:** locking OmniVault does not lock these programs. While `op`, `lpass`, `dcli`, `pass-cli` or your GnuPG key is unlocked, other programs under your user account may be able to use it too. To end the session, run `op signout`, `lpass logout`, `dcli lock`, `pass-cli logout` or `gpgconf --kill gpg-agent`.

## Set up the program

Install the program from its provider and sign in once in a terminal. Then check that it works:

| Password manager | Program | Sign in | Check |
|---|---|---|---|
| pass | `pass` and GnuPG | `pass init <gpg-id>` | `pass ls` |
| gopass | `gopass` 1.15 or later and GnuPG | `gopass setup` | `gopass ls` |
| 1Password | `op` 2.x | `op signin` | `op whoami` |
| LastPass | `lpass` | `lpass login <email>` | `lpass status` |
| Dashlane | `dcli` 6 or later | `dcli sync` | `dcli status` |
| Proton Pass | `pass-cli` 2.3 or later | `pass-cli login` | `pass-cli info` |

## Register the helper

1. Download `omnivault-helper-<version>.zip` from the [latest release](https://github.com/omni-vault/OmniVault/releases/latest) and unpack it.
2. Open a terminal in the unpacked folder and run:

   ```
   python3 install.py
   ```

   This registers the helper for the version from the Chrome Web Store and for Firefox. No other extension may start it. If you loaded a build of your own into a Chromium browser, add its ID from `chrome://extensions`. Enter only the ID of your own build, because that extension can then reach your vaults through the helper:

   ```
   python3 install.py --chrome-id <EXTENSION-ID>
   ```

3. In OmniVault, choose **Add account**, pick the manager and click **Connect**. Your browser asks once whether OmniVault may communicate with native applications.

## Update or remove the helper

Your browser updates the extension but not the helper. If OmniVault says that the helper is out of date, download the new one and run `python3 install.py` again.

To remove it, run `python3 install.py --uninstall`.

## pass and gopass

By default OmniVault decrypts every entry when it syncs, so that search knows usernames and websites. If your key is on a smartcard or needs a touch for each use, set **Decrypt items** in the account to **Only when opening, copying or filling**. The list then comes from the file names alone.

In that mode OmniVault takes the website from the path, as in `web/github.com` or `websites/github.com/ada`. An entry whose website is only written inside the file does not match a page until you have opened it once.

Entries follow the usual layout: the password in the first line, then lines such as `login: ada` and `url: https://example.org`. One-time codes are read from an `otpauth://` line. Deleting is permanent, because there is no trash.

## 1Password

Logins, notes, cards and identities can be created and edited. Deleted items go to 1Password's *Recently Deleted*.

> **Logins with a passkey:** edit them in the 1Password app, not in OmniVault. The `op` program does not show passkeys, and saving a login through it removes the passkey.

The address of an identity cannot be changed through `op`. A new address goes into the notes.

## LastPass

Logins and notes can be created, edited and deleted, and attachments downloaded. The `lpass` program does not hand out one-time codes, custom fields or the password history. Deleting is permanent from OmniVault's point of view.

## Dashlane

Dashlane is read-only, because `dcli` can only read. You see logins with their one-time codes, secure notes, secrets, identities and IDs, but no cards.

`dcli` must keep your master password saved, which is its default. If OmniVault reports the vault as locked, run:

```
dcli configure save-master-password true
dcli sync
```

> **Security:** `dcli` stores the master password encrypted, with its key in your system's keychain. While you are logged in to your computer, programs under your user account may be able to use it.

## Proton Pass

Proton offers `pass-cli` only on paid plans. On other accounts it answers "Your account is not yet allowed to use our CLI", and OmniVault cannot connect. One-time codes and custom fields can be read but not changed.

> **When you edit an entry,** `pass-cli` accepts new values only on its command line. For that short moment, other programs running under your own user account could see them.

## If the program is not found

The helper looks in your `PATH`, `/opt/homebrew/bin`, `/usr/local/bin`, `~/.local/bin` and `~/bin`. For other locations and a self-test you can run yourself, see the [helper's documentation](https://github.com/omni-vault/OmniVault/blob/main/native/README.md). Common messages are explained in [Troubleshooting](troubleshooting.md#the-local-helper).
