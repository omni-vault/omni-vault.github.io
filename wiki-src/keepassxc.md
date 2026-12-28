title: KeePassXC and KeePass
description: Connect a running KeePassXC to OmniVault, or import a KeePass database file.
---
There are two ways to use KeePass entries in OmniVault: connect to a running KeePassXC, or [import the database file](#import-a-database-file) into another account.

## Connect KeePassXC

OmniVault uses KeePassXC's own browser integration. The helper itself is not involved, but its installer sets up the connection.

1. In KeePassXC, open *Settings → Browser Integration* and turn it on. Under *Advanced*, also turn on *Allow keepassxc-proxy to list all entries*. Without it, OmniVault cannot show your entries.
2. Download and unpack the [helper](helper.md#register-the-helper), open a terminal in its folder and run:

   ```
   python3 install.py --keepassxc
   ```

   If it does not find KeePassXC's proxy program, add `--keepassxc-proxy <PATH>`. For an extension you built yourself, add `--chrome-id <EXTENSION-ID>`.
3. Open your database in KeePassXC. In OmniVault, choose **Add account → KeePassXC → Connect**. KeePassXC asks you to accept the connection and give it a name.

To remove the connection, open *Database → Database Settings → Browser Integration* in KeePassXC.

> **Security:** listing all entries is a setting of KeePassXC itself. It lets every connected browser extension see the names and addresses of all your entries, not only those of the current website. The connection stays approved for this browser profile until you remove it in KeePassXC. Remove it when you stop using OmniVault or give the computer away.

## What works

You can list, fill, create, edit and delete logins, see the current one-time code and create groups. KeePassXC may ask you to confirm when OmniVault reads or deletes an entry.

KeePassXC's interface does not offer notes, custom fields, one-time code secrets, title changes or moving entries. Entries without a website address cannot be opened.

This connection has been tested against a simulated KeePassXC only.

## Import a database file

You can import a `.kdbx` file (KDBX 3.1 or 4) into any account OmniVault can write to. Open **Tools → Import & export**, choose the file, and enter the master password and the key file if you use one. The file is decrypted in your browser and not changed.

This is a one-time copy. Later changes in the file do not appear in OmniVault.

Not supported are KeePass 1 files (`.kdb`) and databases encrypted with Twofish. Save them as `.kdbx` with AES-256 or ChaCha20 first.
