title: Psono
description: Connect a self-hosted Psono server or psono.pw to OmniVault, and see which entries can be changed.
---
OmniVault signs in to a Psono server the way Psono's own clients do. Your password stays in the browser, and only a key derived from it goes to the server.

## Connect

Choose **Add account → Psono** and enter:

- **Server address:** the address of the Psono API, which usually ends in `/server`. For psono.pw it is `https://www.psono.pw/server`. If you enter the site address, OmniVault tries `/server` itself.
- **Username:** in full, such as `name@example.org`

As a second factor you can use an authenticator app, a YubiKey OTP or a Duo passcode. Duo push and security keys do not work yet. Accounts that sign in through LDAP, SAML or OIDC are not supported either.

On the first sign-in OmniVault remembers the server's signing key and refuses to sign in if it changes.

> **Security:** the first sign-in decides which key is trusted, so make it on a network you trust. Entries you create in a shared folder are visible to everyone the folder is shared with.

## What you can do

- See your password datastore with its folders and the folders shared with you
- Create logins and notes, and edit website passwords, application passwords and notes
- Move entries within the datastore or within one shared folder
- Create folders at the top level
- Delete entries into Psono's trash, and restore or remove them under **Tools → Trash**

Cards, identities and other entry types are read-only. Attachments, password history, passkeys and sharing are not supported yet.

A Psono session lasts 12 hours at most. Locking the account in OmniVault ends it on the server too.
