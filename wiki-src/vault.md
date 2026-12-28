title: HashiCorp Vault and OpenBao
description: Use the KV secrets engine of HashiCorp Vault or OpenBao as an account in OmniVault, and see how secrets map to logins.
---
OmniVault reads and writes the KV secrets engine, version 2. Other secrets engines and KV version 1 are not supported.

## Connect

Choose **Add account** and pick **HashiCorp Vault / OpenBao**. The form asks for:

| Field | Meaning |
|---|---|
| Server address | Address of your server |
| KV mount | Where the engine is mounted; `secret` by default |
| Path prefix (optional) | Shows only the secrets below this path |
| Namespace (optional) | Sent as `X-Vault-Namespace` |
| Sign-in method | A token, or username and password (`userpass`) |

The token is kept in memory only and renewed while you use it. OIDC and server-side MFA are not supported.

> **Security:** OmniVault can do whatever your token can. Use a token or user whose policy covers only the paths you need, never a root token. Everyone with read access to a path sees what you save there.

## How secrets become entries

| In Vault or OpenBao | In OmniVault |
|---|---|
| Path `web/github` | Folder `web`, title `github` |
| `username`, `login` or `user` | Username |
| `password` | Password |
| `url`, `uri` or `website` | Website; separate several with spaces or line breaks |
| `notes` | Notes |
| `totp` or `otp` | One-time code, as a secret or an `otpauth://` address |
| Any other key | Hidden custom field |
| A secret without `password` | Note |

Upper and lower case do not matter, and OmniVault writes keys back under the name they had.

## Change and delete

- If someone changed a secret in the meantime, OmniVault reports a conflict and does not overwrite it.
- Deleting is a soft delete of the current version. You find it under **Tools → Trash**, where you can restore it or delete all versions for good.
- Renaming or moving writes the secret to the new path and soft-deletes the old one.
- **Version history** in an entry shows older versions. Your token needs `read` on the entry's `metadata` path for it.

## Limits

An account shows at most 2,000 entries and 12 folder levels. Use the path prefix to narrow it down. Paths your token may not list or read are skipped, and OmniVault says so.
