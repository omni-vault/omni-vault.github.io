title: Import and export
description: Import files from other password managers and browsers into OmniVault, and export your entries, encrypted or not.
---
Both are under **Tools → Import & export**. Files are read and written in your browser and are not uploaded anywhere. Only the imported entries go to the account you choose.

## Import a file

1. Unlock the account that should receive the entries.
2. Choose the file. OmniVault recognizes the format by itself.
3. Enter the password if the file has one, check the summary and click **Import**.

| Source | File |
|---|---|
| Bitwarden, Vaultwarden | `.json`, also encrypted |
| 1Password | `.1pux` |
| Proton Pass | `.zip`, `.pgp` or `data.json` |
| KeePass, KeePassXC | `.kdbx` or KeePass 2 `.xml` |
| Chrome, Safari, LastPass, NordPass, Dashlane and others | `.csv` |

Two things to know about encrypted Bitwarden exports: a *password-protected* export can be imported into any account, while an *account-restricted* one can be opened only with the unlocked Bitwarden account it came from.

What the target cannot store, including unknown CSV columns, goes into the notes.

> **Security:** export files from browsers and many managers contain all your passwords as plain text. Delete them after the import, also from the trash and any synced folder.

## Export your entries

You can export one account or all unlocked accounts.

| Format | Protection | Use it for |
|---|---|---|
| Bitwarden JSON, password-protected | Encrypted with a password you choose | Backups, and moving to Bitwarden or Vaultwarden |
| Bitwarden JSON | None | Managers that cannot read the encrypted file |
| CSV | None | Anything else; contains logins and notes only |

The password of an encrypted export is not stored anywhere. If you lose it, the file cannot be opened.

> **Security:** whoever has an unencrypted export has all your passwords. Save it only on an encrypted drive, never in a synced folder, and delete it right after use. An encrypted export can be attacked with unlimited guesses once someone has the file, so choose a long passphrase.
