title: Passkeys
description: Create passkeys with OmniVault, sign in to websites with them, and understand when your browser takes over.
---
OmniVault can create passkeys and sign you in with them. It stores them in a Bitwarden or Vaultwarden account, in the same format the Bitwarden apps use, so they work there as well. The other password managers do not offer a way to store passkeys that OmniVault could use.

## Turn passkeys on

1. Add and unlock a [Bitwarden or Vaultwarden account](bitwarden.md).
2. Under **Settings → On websites**, turn on **Create passkeys with OmniVault and sign in with them**.
3. Allow access to websites when your browser asks, and reload pages that are already open.

## Create a passkey

Start on the website, usually in its security settings. When the site asks for a passkey, OmniVault opens a **Save passkey?** dialog. Choose an existing login or a new one and confirm.

To save the passkey somewhere else, such as on your phone or a security key, choose **Use another device or the browser**.

> **Security:** a passkey in OmniVault is as safe as the Bitwarden or Vaultwarden account it is stored in. Protect that account with a strong master password and a second factor. A passkey on a security key cannot be copied, which makes it the better choice for your most important accounts. Keep a second way to sign in in case you lose access to the vault.

## Sign in

When a website asks for a passkey, OmniVault lists the ones that fit. If the account is locked, you can unlock it right there. If OmniVault has no matching passkey, your browser's own dialog appears as usual.

## Limits

- **Embedded pages:** in Chromium browsers, passkeys also work inside a page embedded from another site if the outer page allows it. In Firefox, the browser handles those requests.
- **PRF and large blob:** Bitwarden's format has no place for these passkey extensions, so OmniVault does not offer them. Websites that need them should use a different authenticator.
- **1Password logins:** saving a login through OmniVault removes a passkey stored in it. See [1Password](helper.md#1password).
- **Bitwarden's new encryption format:** accounts that use it are [read-only](bitwarden.md#bitwardens-new-encryption-format), so no new passkeys can be saved there.

If the dialog does not appear, see [Troubleshooting](troubleshooting.md#websites-filling-and-passkeys).
