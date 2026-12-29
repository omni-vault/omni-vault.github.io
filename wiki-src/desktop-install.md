title: Install the desktop app
nav: Install the app
description: Download the OmniVault desktop app for Windows or Linux, or build it yourself, and keep it up to date.
---
## Download

Get the app from the [latest release on GitHub](https://github.com/omni-vault/OmniVault-Desktop/releases/latest). [Build targets](build-targets.md#desktop-app) lists the systems it is made for.

> **Security:** download the app only from this page. A changed copy could read everything you unlock in it.

## Install it on Windows

1. Start the installer, `OmniVault-<version>-windows-x86_64-setup.exe`.
2. Choose for whom OmniVault is installed. Nothing is preselected.
3. Choose [how OmniVault is updated](desktop-settings.md#updates). You can change this later in the settings.

| | For all users of this computer | Only for me |
|---|---|---|
| Folder | `C:\Program Files\OmniVault` | `%LOCALAPPDATA%\Programs\OmniVault` |
| Administrator rights | For the installation and every update | Never |
| Who can change the program | Administrators | Every program you start |
| Updates in the background | Loaded by the app, installed after you agree | Yes |

> **Security:** if you install OmniVault only for yourself, every program that you start could change it, and so reach your passwords. The same applies to a version you built yourself and to any other folder your account can change. An installation for all users protects against this.

To switch from one to the other, remove OmniVault in the Windows settings under **Apps** first. Your accounts and settings stay.

The app needs Microsoft Edge WebView2. If it is missing, the installer offers to open Microsoft's download page.

### Install without questions

`/S` installs without a window. Add `/CURRENTUSER` (the default) or `/ALLUSERS`, and `/UPDATES=auto`, `/UPDATES=notify` or `/UPDATES=off`. Without `/UPDATES` the app asks at its first start.

## Build it yourself

You need [Rust](https://www.rust-lang.org/tools/install) and, on Linux, the WebKitGTK development packages listed in the [repository](https://github.com/omni-vault/OmniVault-Desktop#build-and-measure-linux). Then run:

```
git clone https://github.com/omni-vault/OmniVault-Desktop.git
cd OmniVault-Desktop
cargo build --release -p omnivault-app -p omnivault-host --features omnivault-app/custom-protocol
```

The two finished programs are in `target/release` and belong in the same folder. If you move them, start the app once, so that connected browsers find it again.

Please [report what does not work](https://github.com/omni-vault/OmniVault-Desktop/issues).

> **Security:** your own build does not update itself. Pull the source code and build again regularly to get fixes.

## Uninstall

Before you remove the app, open its settings and remove Windows Hello there. Quit the app, then remove it in the Windows settings under **Apps**. This also removes its entries for your browsers. If you built it yourself, remove the browsers in the settings too, then delete the programs. Removing an account in the app also deletes its offline copy. The files listed under [What it stores on your computer](desktop.md#what-it-stores-on-your-computer) stay until you delete them, and so does the entry "OmniVault settings" in the Windows Credential Manager or the Linux keyring. Your vaults are not affected.
