title: Copy, move, mirror and check
description: Move entries between password managers, keep accounts in step with mirror rules, and find duplicates and weak passwords.
---
Open **Tools** with the tool button at the top. Unlock every account you want to work with first.

## Move to another password manager

1. Add both accounts to OmniVault and unlock them.
2. Open **Tools → Select** and filter by the account you are leaving.
3. Tick the entries, or use **Select all shown**.
4. Choose **Copy** or **Move**, then the target account and folder.

> **Security:** copy first, check the result in the new manager, and delete the originals afterwards. When you move, each original is deleted only after its copy was created.

OmniVault tells you beforehand what the target cannot store. Custom fields that have no place there are written into the notes. A card or identity becomes a note if the target has no such type.

Entries that OmniVault cannot reach, such as LastPass one-time codes, have to come from an export file. See [Import and export](import-export.md).

## Mirror one account to another

A rule under **Tools → Mirror** copies logins and notes in one direction, from a source account or folder to a target, and keeps the copies up to date.

- Changes in the source overwrite the copy. Changes you make to the copy are lost the next time the source changes, so edit the source.
- You decide for each rule whether entries removed from the source are deleted in the target too.
- Rules run with every automatic sync and when you click **Run now**, as long as both accounts are unlocked. [Automatic sync](accounts.md#sync) is off by default.

> **Security:** a mirror is not a backup, because mistakes in the source reach the target as well. It also puts the same passwords into two places, and the weaker of the two accounts decides how safe they are. If the target is shared, its members see the copies.

## Find duplicates and weak passwords

**Tools → Review** has two groups:

- **Duplicates:** entries with the same website and username, within one account or across accounts
- **Passwords:** reused passwords, weak passwords and passwords found in data breaches

Duplicates, reuse and weakness are checked in your browser. For data breaches, OmniVault asks *Have I Been Pwned* and needs your permission first. It sends the first five characters of a hash of each password, never the password, username or website. The service can see your IP address and that you made the check.

## Restore deleted entries

**Tools → Trash** shows deleted entries of Bitwarden, Vaultwarden, Vault, OpenBao and Psono accounts. You can restore them or delete them forever.

Entries deleted from 1Password and Proton Pass are in the trash of their own apps. With Passbolt, pass, gopass and LastPass, deleting in OmniVault is permanent.
