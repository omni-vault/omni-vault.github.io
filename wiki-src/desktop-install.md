title: Install the desktop app
nav: Install the app
description: Download the OmniVault desktop app for Windows or Linux, or build it yourself, and keep it up to date.
---
## Download

Get the app from the [latest release on GitHub](https://github.com/omni-vault/OmniVault-Desktop/releases/latest). [Build targets](build-targets.md#desktop-app) lists the systems it is made for.

> **Security:** download the app only from this page. A changed copy could read everything you unlock in it.

## Where the app is installed

> **Security:** if the app is in a folder that your user account can change, any program that runs under your account can replace it. This is the case when it is installed for your account only, when you use a portable version and when you built it yourself. An installation for all users needs administrator rights, and so does changing it.

The parts of the app belong in the same folder. If you move them, start the app once, so that connected browsers find it again.

## Build it yourself

You need [Rust](https://www.rust-lang.org/tools/install) and, on Linux, the WebKitGTK development packages listed in the [repository](https://github.com/omni-vault/OmniVault-Desktop#build-and-measure-linux). Then run:

```
git clone https://github.com/omni-vault/OmniVault-Desktop.git
cd OmniVault-Desktop
cargo build --release -p omnivault-app -p omnivault-host --features omnivault-app/custom-protocol
```

The two finished programs are in `target/release`. Please [report what does not work](https://github.com/omni-vault/OmniVault-Desktop/issues).

> **Security:** your own build does not update itself. Pull the source code and build again regularly to get fixes.

## Uninstall

Before you remove the app, open its settings and remove Windows Hello and your browsers there. Removing an account in the app also deletes its offline copy. The files listed under [What it stores on your computer](desktop.md#what-it-stores-on-your-computer) stay until you delete them. Your vaults are not affected.
