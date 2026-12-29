title: Build targets
description: Which packages of the OmniVault extension and desktop app are built, for which browsers, systems and processors, and which are only planned.
---
This page lists what is built from the two OmniVault repositories, and for whom. It is based on the build files and automatic checks as of 29 December 2026.

| Status | Meaning |
|---|---|
| **Download** | You can install or download it now |
| **Build it yourself** | The source code builds, but there is no download |
| **Planned** | It does not exist yet, and there is no date |

## At a glance

| Target | Extension | Desktop app |
|---|---|---|
| Chrome, Edge, Brave and other Chromium browsers | **Download** | – |
| Firefox 140 or later | **Download** | – |
| Windows, 64-bit Intel and AMD (x86-64) | Runs in the browser | **Build it yourself** |
| Linux, 64-bit Intel and AMD (x86-64) | Runs in the browser | **Build it yourself** |
| macOS | Runs in the browser | Not built or tested |
| ARM processors | Runs in the browser | Not built or tested |
| Android, iOS | Not supported | Not supported |

## Browser extension

One source tree gives two packages. They do not depend on the operating system or processor, because the browser runs them.

| Package | For | Status |
|---|---|---|
| `omnivault-<version>-chrome.zip` | Chrome, Edge, Brave and other Chromium browsers. The Chrome Web Store delivers this package. | **Download** |
| `omnivault-<version>-firefox.zip` | Firefox 140 or later on the desktop. Firefox Add-ons delivers this package. | **Download** |
| `omnivault-helper-<version>.zip` | The [local helper](helper.md) for pass, gopass, 1Password, LastPass, Dashlane, Proton Pass and KeePassXC. A set of Python scripts for Windows, macOS and Linux that needs Python 3.8 or later. | **Download** |
| `omnivault-<version>-source.zip` | The source code of the same version, for reviewers and for [checking a release](install.md#check-a-release) | **Download** |
| `SHA256SUMS` | Checksums of the four archives | **Download** |

Install the extension from [your browser's store](install.md#from-your-browsers-store). All five files are attached to the [latest release on GitHub](https://github.com/omni-vault/OmniVault/releases/latest).

> **Security:** the browser updates only the version from the store. If you load a package from GitHub by hand, you have to replace it yourself when a new version fixes a problem.

The two packages differ in a few places:

- The Chromium package uses the browser's side panel, the Firefox package its sidebar.
- [Device unlock](accounts.md#lock-and-unlock) works only in Chromium browsers.
- The code is compiled for Chrome 120 and Firefox 140 or later.

Every change is built and tested automatically on Linux, in Chromium. The tests in Firefox are started by hand.

## Desktop app

There are no releases yet. The app consists of two programs, which belong in the same folder:

| Program | Purpose |
|---|---|
| `omnivault-app` | The app itself, with its window and tray icon |
| `omnivault-host` | A small helper that browsers start to reach the app |

On Windows, both names end in `.exe`. [Install the desktop app](desktop-install.md#build-it-yourself) explains how to build the app.

| System | Rust target | What is checked | Status |
|---|---|---|---|
| Linux, x86-64 | `x86_64-unknown-linux-gnu` | Every change: the whole app is built and tested on Ubuntu 24.04 | **Build it yourself** |
| Windows, x86-64, Microsoft tools | `x86_64-pc-windows-msvc` | Every change: the app is built, installed, replaced and removed with the installer. The connection to the browser, updates and the key check for Windows Hello are tested, the rest of the app is not | **Build it yourself** |
| Windows, x86-64, built on Linux | `x86_64-pc-windows-gnu` | Not part of the automatic checks; used for test versions that are tried by hand | **Build it yourself** |
| macOS | – | Nothing. The source code has parts for macOS, but they are untested. | Not built |
| Windows or Linux on ARM | – | Nothing | Not built |

On Linux the app needs WebKitGTK 4.1. Auto-type works with X11, but not with Wayland.

> **Security:** an app you built yourself does not update itself. Pull the source code and build again regularly to get fixes.

### Installer for Windows

The source code also contains an [installer](desktop-install.md#install-it-on-windows), `OmniVault-<version>-windows-x86_64-setup.exe`. It is built with NSIS 3 and installs the app for all users or only for you. There is no download yet.

### Planned

- A portable version for Windows
- Downloads that the app can use to update itself. The [search for updates](desktop-settings.md#updates) is in the source code and starts with the first release.

Packages for Linux distributions, macOS and ARM are not decided.
