title: Bitwarden and Vaultwarden
description: Connect Bitwarden, Vaultwarden or a self-hosted Bitwarden server to OmniVault, with two-step login, SSO or an API key.
---
OmniVault signs in to your server directly and decrypts the vault in your browser. It works with bitwarden.com, bitwarden.eu, Vaultwarden and self-hosted Bitwarden.

## Connect

Choose **Add account → Bitwarden / Vaultwarden**, enter your email address and pick the server. For your own server, choose **Self-hosted / Vaultwarden …** and enter its address. Then unlock with your master password.

If Bitwarden does not know the device yet, it sends a code to your email address. Enter it in OmniVault.

## Two-step login

| Method | Works | Notes |
|---|---|---|
| Authenticator app (TOTP) | Yes | |
| Email code | Yes | |
| YubiKey OTP | Yes | |
| Duo | Yes | Opens in a new tab; OmniVault continues when you are done |
| Security key or passkey (FIDO2) | Experimental | Opens your web vault in a tab, where you confirm |

If your method does not work, sign in with your personal API key instead. In the Bitwarden web vault you find it under *Account settings → Security → Keys → API key*. In OmniVault, open **Sign in with API key …** in the unlock form.

> **Security:** the API key signs in without your second factor, so guard it like a password. Your master password is still needed to decrypt the vault. OmniVault keeps the key in memory only. If it may have leaked, replace it in the web vault.

## Single sign-on

If your organization uses SSO, choose **Sign in with SSO** and enter the organization identifier. After you sign in there, OmniVault asks for your master password to decrypt the vault.

Accounts without a master password (trusted devices or Key Connector) are not supported.

## Organizations

Items of your organizations appear with your own. You can move an item into an organization, choose its collections and change them later. Permissions, members and policies are managed in the Bitwarden apps.

> **Security:** everyone with access to one of the chosen collections can see the item, and OmniVault cannot undo the move. If you take access away later, change the password as well, because people may have kept it.

## Attachments

You can download, add and delete attachments of up to 30 MB. In the Bitwarden cloud, attachments need a paid plan, and OmniVault asks for access to Bitwarden's file storage (`*.blob.core.windows.net`) when you first upload one.

## Bitwarden's new encryption format

Bitwarden has prepared a new encryption format ("encryption v2"). OmniVault can read accounts that use it but not change them yet.

## More for Bitwarden accounts

- [Passkeys](passkeys.md) on websites
- [Send and emergency access](send-emergency.md)
