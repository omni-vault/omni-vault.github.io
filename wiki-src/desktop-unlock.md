title: PIN and Windows Hello
description: Open the OmniVault desktop app again with a PIN or Windows Hello, and decide whether that also works after a restart.
---
After the app has locked, a PIN or, on Windows, Windows Hello can open your accounts again. Set them up in the app's settings.

## PIN

The PIN has 4 to 12 digits, works until you close the app and is discarded after five wrong attempts.

## Windows Hello

Windows Hello accepts your face, your fingerprint or your Windows Hello PIN.

The key is tied to Windows Hello. Without your confirmation, no program can read it.

> **Security:** anyone who knows your Windows Hello PIN can open OmniVault. Malicious software in your user account can show a Windows Hello prompt too, so confirm one only if you have just clicked in OmniVault.

## Also after a restart

Normally you need your master password after a restart. If you turn on **Also after a restart of OmniVault or the computer**, Windows Hello is enough. KeePass and Passbolt accounts always ask for their password, because OmniVault does not store master passwords.

> **Security:** with this option, the keys of your accounts stay on your computer, encrypted with the key behind Windows Hello. It is off by default. Leave it off if other people know your Windows Hello PIN. To delete the stored keys, turn the option off again or choose **Use the master password** on the lock screen.

The option needs a Windows Hello key that is in the TPM, the security chip found in most current computers. The app asks Windows where the key is and shows the answer in the settings. If Windows protects the key by software only, someone with a copy of your disk could try out your Windows Hello PIN. The option is therefore not available then, and the app turns it off if it was on.

An active TPM is not enough: if Windows Hello was set up before the TPM was turned on, new keys can still be protected by software only. Setting up Windows Hello again in OmniVault does not change that. You have to reset Windows Hello in Windows.

> **Security:** resetting Windows Hello deletes your PIN, face and fingerprint and, on current versions of Windows 11, [all passkeys stored in Windows](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq). Set up another way to sign in for each of these passkeys first, and make sure that you can sign in to Windows with your password.

The [steps](https://github.com/omni-vault/OmniVault-Desktop#moving-windows-hello-into-the-tpm) are in the repository. They have worked on one computer with Windows 11, but Microsoft does not document that they move the key, so check the result in the app's settings.

## Entries that ask for the master password

Some entries ask for the master password before they open. You can let Windows Hello answer instead, separately for each account: enter the master password once and tick **From now on, accept Windows Hello instead for this account**. Exports do not accept Windows Hello.

> **Security:** the extra question then protects these entries only as well as your Windows Hello PIN. You can turn this off for each account in the settings.

Setting up, locking and unlocking have been tried on Windows 11. So has moving the key into the TPM. The restart option with such a key and the protected entries have not been tested on Windows yet.
