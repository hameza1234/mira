# React Native Tools

[![Build Status](https://dev.azure.com/vscode-webdiag-extensions/VS%20Code%20WebDiag%20extensions/_apis/build/status/%5BUnit%20tests%5D%20vscode-react-native%20%5Bmaster%5D?branchName=master)](https://dev.azure.com/vscode-webdiag-extensions/VS%20Code%20WebDiag%20extensions/_build/latest?definitionId=60&branchName=master)

**Stable Release:**
![Visual Studio Marketplace Version](https://img.shields.io/visual-studio-marketplace/v/msjsdiag.vscode-react-native?color=deep%20green&label=Version)
![Visual Studio Marketplace Rating (Stars)](https://img.shields.io/visual-studio-marketplace/stars/msjsdiag.vscode-react-native?label=Rating)

**Preview Release:**
![Visual Studio Marketplace Version](https://img.shields.io/visual-studio-marketplace/v/msjsdiag.vscode-react-native-preview?color=deep%20green&label=Version)
![Visual Studio Marketplace Rating (Stars)](https://img.shields.io/visual-studio-marketplace/stars/msjsdiag.vscode-react-native-preview?label=Rating)

## React Native Tools Preview

A [nightly preview version](https://marketplace.visualstudio.com/items?itemName=msjsdiag.vscode-react-native-preview) of the extension is available, which is automatically released daily at 9 PM PST whenever changes are made to the codebase.

**Important:** If both the stable and preview versions are installed simultaneously, only the stable version will be activated to prevent conflicts. To use the preview version, you must disable or uninstall the stable version and reload VS Code.

## About the Extension

This Visual Studio Code extension delivers a comprehensive development environment tailored specifically for React Native projects. It empowers developers to **debug applications seamlessly and execute `react-native` commands efficiently** directly from the Command Palette, streamlining your development workflow.

![React Native features](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/react-features.gif)

<!-- TABLE OF CONTENTS -->

# Table of Contents

- [React Native Tools Preview](#react-native-tools-preview)
- [About the Extension](#about-the-extension)
- [Getting Started](#getting-started)
- [React Native Commands in the Command Palette](#react-native-commands-in-the-command-palette)
- [Customize Metro Configuration](#customize-metro-configuration)
- [Debugging React Native Applications](#debugging-react-native-applications)
  - [Hermes Engine](#hermes-engine)
  - [Android Applications](#android-applications)
    - [Custom Build for Android Apps](#custom-build-for-android-apps)
  - [iOS Applications](#ios-applications)
    - [iOS Devices](#ios-devices)
    - [Custom Scheme for iOS Apps](#custom-scheme-for-ios-apps)
    - [iOS Direct Debugging](#ios-direct-debugging)
    - [iOS Hermes Debugging](#ios-hermes-debugging)
  - [Expo Applications](#expo-applications)
    - [Debug on Expo Go](#debug-on-expo-go)
    - [Debug on expo-dev-client](#debug-on-expo-dev-client)
    - [Debug on Expo Web](#debug-on-expo-web)
    - [Configuring Expo](#configuring-expo)
    - [Expo Hermes](#expo-hermes)
  - [Windows Applications](#react-native-for-windows)
    - [Windows Hermes Debugging](#windows-hermes-debugging)
  - [macOS Applications](#react-native-for-macos)
    - [macOS Hermes Debugging](#macos-hermes-debugging)
  - [Debug Out of React Native Project Directory](#debug-out-of-react-native-project-directory)
  - [TypeScript and Haul Based Applications](#typescript-and-haul)
  - [Debugger Configuration Properties](#debugger-configuration-properties)
- [Customization](#customization)
  - [Debug in VS Code Workspace](#debug-in-vscode-workspace)
  - [Logging](#logging)
  - [Build APK and Generate Bundle](#build-apk-and-generate-bundle)
  - [Specifying Custom Arguments for `react-native run-*` Command](#specifying-custom-arguments-for-react-native-run--command)
  - [Setting Up the React Native Packager](#setting-up-the-react-native-packager)
  - [Change Project Root](#change-project-root)
  - [Configure an Android LogCat Monitor](#configure-an-android-logcat-monitor)
  - [Configure Dependencies Versions for Debugging Expo Projects](#configure-dependencies-versions-for-debugging-expo-projects)
  - [Configure Custom Key Bindings for Extension Commands](#configure-custom-key-bindings-for-extension-commands)
  - [Configure Custom Colors for Extension Output Logs](#configure-custom-colors-for-extension-output-logs)
- [Element Inspector](#element-inspector)
- [Network Inspector](#network-inspector)
- [Developing Inside a Docker Container](#developing-inside-a-docker-container)
- [Contributing](#contributing)
- [Known Issues](#known-issues)

# Getting Started

Before diving into React Native development with this extension, ensure you have completed the following prerequisites:

- ✅ [Set up a working React Native development environment](https://reactnative.dev/docs/environment-setup)
- ✅ Have the [`emulator`](https://developer.android.com/studio/run/emulator-commandline) utility available in your system `PATH` (required for Android development)
- ✅ Install [VS Code](https://code.visualstudio.com) and [install this extension from the Marketplace](https://marketplace.visualstudio.com/items?itemName=msjsdiag.vscode-react-native)
- ✅ Open your React Native project root folder in VS Code
- ✅ Run the **"React Native: Check development environment configuration"** command to verify that all required software is properly installed and recognized

> **Note:** The extension utilizes the `.vscode/.react` directory at your project root to store temporary files needed for debugging sessions. While these files are typically cleaned up automatically after debugging ends, we recommend adding this directory to your project's `.gitignore` file to keep your repository clean.

# React Native Commands in the Command Palette

Access all React Native commands by opening the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and typing `React Native` to see the available options.

![React Native commands](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/command-palette.png)

**Quick Commands:**
- **Run Android** — Executes `react-native run-android` to launch your app on Android
- **Run iOS** — Executes `react-native run-ios` to launch your app in the iOS simulator
- **Packager Commands** — Start, stop, or restart the [Metro Bundler](https://github.com/facebook/metro-bundler) (formerly React Packager)

### Complete Command Reference

| Command Name                                    | Command ID                            | Description                                                                                                                                                                                                                                |
| ----------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Launch Android Emulator                         | `reactNative.launchAndroidSimulator`  | Displays a list of available Android emulators for selection and launches the chosen one. If only one emulator is installed, it will be selected automatically                                                                         |
| Launch iOS Simulator                            | `reactNative.launchIOSSimulator`      | Prompts you to select an iOS simulator system version, then the simulator name, and launches it. If only one simulator is available, it will be selected automatically                                                                         |
| Launch ExpoWeb                                  | `reactNative.launchExpoWeb`           | Checks if the current project is an Expo project and launches ExpoWeb if applicable                                                                                                                                                                    |
| Run Android on Emulator                         | `reactNative.runAndroidSimulator`     | Runs an Android application on an emulator. Execution order: verify platform support, load run arguments, start Packager, launch app on selected emulator. Ensure the `emulator` utility is in your `PATH`                             |
| Run Android on Device                           | `reactNative.runAndroidDevice`        | Runs an Android application on a connected physical device. Execution order: verify platform support, load run arguments, start Packager, launch app on all connected devices                                                                                    |
| Run iOS on Simulator                            | `reactNative.runIosSimulator`         | Runs an iOS application on a simulator. Execution order: load run arguments, verify platform support, start Packager, launch app on a single connected simulator                                                                               |
| Run iOS on Device                               | `reactNative.runIosDevice`            | Runs an iOS application on a connected physical device. Execution order: load run arguments, verify platform support, start Packager, launch app on a single connected device                                                                                    |
| Run Expo                                        | `reactNative.runExponent`             | Runs an Expo application. Execution order: authenticate with Expo, load run arguments, start Packager, launch app                                                                                                                                  |
| Run Windows                                     | `reactNative.runWindows`              | Runs a React Native for Windows application. Execution order: verify platform support, load run arguments, start Packager, launch app                                                                                                                            |
| Run macOS                                       | `reactNative.runMacOS`                | Runs a React Native for macOS application. Execution order: verify platform support, load run arguments, start Packager, launch app                                                                                                                        |
| Start Packager                                  | `reactNative.startPackager`           | Starts the Metro Packager in the current project workspace folder                                                                                                                                                                                         |
| Stop Packager                                   | `reactNative.stopPackager`            | Stops the running Metro Packager                                                                                                                                                                                                                              |
| Restart Packager                                | `reactNative.restartPackager`         | Restarts the Metro Packager and clears its cache                                                                                                                                                                                            |
| Publish To Expo                                 | `reactNative.publishToExpHost`        | Publishes your app to Expo Host. Execution order: authenticate with Expo, execute `Run Expo` command, then publish app to host                                                                                                                            |
| Show Dev Menu                                   | `reactNative.showDevMenu`             | Opens the development menu for the running application on iOS or Android device/emulator                                                                                                                                                          |
| Reload App                                      | `reactNative.reloadApp`               | Reloads the running application                                                                                                                                                                                                                      |
| Run Element Inspector                           | `reactNative.runInspector`            | Launches development tools for inspecting application UI elements                                                                                                                                                                                 |
| Stop Element Inspector                          | `reactNative.stopInspector`           | Stops the Element Inspector development tools                                                                                                                                                                                 |
| Run React Native LogCat Monitor                 | `reactNative.startLogCatMonitor`      | Creates a LogCat Monitor for the selected online Android device to view device logs. Default filtering: `["*:S", "ReactNative:V", "ReactNativeJS:V"]`. [Learn how to configure filtering](#configure-an-android-logcat-monitor) |
| Stop React Native LogCat Monitor                | `reactNative.stopLogCatMonitor`       | Stops an existing LogCat Monitor and removes its output channel                                                                                                                                                                            |
| Run Network Inspector                           | `reactNative.startNetworkInspector`   | Launches the [Network Inspector](#network-inspector)                                                                                                                                                                                                |
| Stop Network Inspector                          | `reactNative.stopNetworkInspector`    | Stops the [Network Inspector](#network-inspector)                                                                                                                                                                                               |
| Check Development Environment Configuration     | `reactNative.testDevEnvironment`      | Verifies your development environment and checks for common configuration issues                                                                                                                                                                                    |
| Open EAS Project in Web Page                    | `reactNative.openEASProjectInWebPage` | Opens your EAS build project in the EAS project portal                                                                                                                                                                                                  |
| Open React Native Upgrade Helper in Web Page    | `reactNative.openRNUpgradeHelper`     | Opens the official React Native upgrade helper tool in your browser (supports RN, RN for Windows, RN for macOS)                                                                                                                                                |
| Revert Extension Input in Open Package Module   | `reactNative.revertOpenModule`        | Quickly reverts code changes made by react-native-tools in the Open Module feature                                                                                                                                                           |

## Using Commands in VS Code Tasks

You can integrate React Native Tools commands into VS Code tasks for automated workflows. Create a `.vscode/tasks.json` file in your project and configure tasks as follows:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Run Android on Emulator",
      "command": "${command:reactNative.runAndroidSimulator}",
      "problemMatcher": []
    }
  ]
}
```

# Customize Metro Configuration

Metro is the JavaScript bundler included with React Native. You can customize Metro's behavior by creating or modifying a `metro.config.js` file in your project root.

> **Note:** Starting from React Native 0.72.0, Metro configuration loading is handled by React Native CLI through `@react-native/metro-config`.

# Debugging React Native Applications

## Creating Debug Configurations

To begin debugging, you'll need to create a debug configuration in your `.vscode/launch.json` file. The extension provides multiple ways to set this up:

### Method 1: Using the Configuration Wizard

1. Open your `launch.json` file (create it if it doesn't exist)
2. Click the **"Add Configuration..."** button
3. Select **"React Native"** from the list
4. The extension will guide you through creating a configuration using dropdown menus at the top of the editor
5. Your configuration will be automatically generated and added to `launch.json`

![Add React Native debug configuration](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/add-debug-configuration.gif)

> **For Expo Projects:** If you're using Expo SDK 48 or newer, make sure to select **"Application in direct mode (Hermes)"** when creating your debug configuration.

### Method 2: Using the Debug View

If you don't have a `launch.json` file yet:

1. Click the debug icon ![Choose React Native debugger](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/debug-view-icon.png) in the View bar
2. Click the configuration (gear) icon ![Configure-gear](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/configure-gear-icon.png)
3. Select **"React Native"** as the debug environment

![Choose React Native debugger](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/choose-debugger.png)

VS Code will generate a `launch.json` file with default configurations. You can then select the appropriate configuration from the dropdown and press **F5** (or click the green play button ![Configure-gear](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/debug-icon.png)) to start debugging.

![React Native launch targets](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/debug-targets.png)

### Method 3: Dynamic Debugging Configurations

You can start debugging without creating a `launch.json` file:

1. In the **Run and Debug** panel, click **"Show all automatic debug configurations"**
2. Select **"React Native"** from the extensions list
3. Choose your desired configuration from the dropdown
4. Press **F5** to start debugging

![Run dynamic debugging configuration](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/dynamic-debugging-configuration.gif)

### Method 4: Debug Button in Editor

Click the **Debug** button in the Editor Title area (upper right corner) to quickly start debugging. Use the dropdown next to the button to select a specific debugging scenario.

![Select and run debugging command](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/debug-commands-button.png)

## Enabling Remote Debugging

Once your app is running, you need to enable remote debugging:

1. [Open the developer menu](https://reactnative.dev/docs/debugging#accessing-the-in-app-developer-menu) in your application (shake device or use `Cmd+D` / `Ctrl+M`)
2. Tap **"Debug JS Remotely"**

![React Native enable remote debug](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/enable-remote-debug.png)

The extension supports debugging multiple devices and configurations simultaneously. Continue reading for platform-specific instructions.

## Hermes Engine

Starting with [React Native 0.70.0](https://github.com/facebook/react-native/releases/tag/v0.70.0), Hermes became the default JavaScript engine. Learn more in the [official announcement](https://reactnative.dev/blog/2022/07/08/hermes-as-the-default).

**What is Hermes?** Hermes is an open-source JavaScript engine developed by Meta (formerly Facebook) specifically optimized for React Native. It delivers:
- ⚡ **Improved performance** — Faster app startup and execution
- 📦 **Reduced app size** — Smaller bundle sizes
- 🔧 **Better debugging** — Enhanced debugging capabilities

Learn more about Hermes and how to enable/disable it in the [official documentation](https://reactnative.dev/docs/hermes).

> **Note:** Debugging apps with Hermes enabled is currently experimental. Check [this issue](https://github.com/microsoft/vscode-react-native/issues/1266) for known limitations and updates.

### Android Hermes

To debug Android apps using the Hermes engine, use the **"Debug Android Hermes - Experimental"** launch configuration:

```json
{
  "name": "Debug Android Hermes - Experimental",
  "cwd": "${workspaceFolder}",
  "type": "reactnativedirect",
  "request": "launch",
  "platform": "android"
}
```

### iOS Hermes

The extension provides experimental support for debugging iOS Hermes applications. See the [iOS Hermes debugging](#ios-hermes-debugging) section for detailed instructions.

### macOS Hermes

Experimental support is available for debugging macOS Hermes applications. See the [macOS Hermes debugging](#macos-hermes-debugging) section for details.

### Windows Hermes

Experimental support is available for debugging Windows Hermes applications. See the [Windows Hermes debugging](#windows-hermes-debugging) section for details.

### Attach to Running Hermes Application

To attach to an already running Hermes application, use the **"Attach to Hermes application - Experimental"** configuration:

```json
{
  "name": "Attach to Hermes application - Experimental",
  "cwd": "${workspaceFolder}",
  "type": "reactnativedirect",
  "request": "attach"
}
```

## Android Applications

### Custom Build for Android Apps

To use a custom `applicationIdSuffix` for launching a specific build variant, pass it via the `runArguments` parameter:

```json
"runArguments": ["--appIdSuffix", "customAppIdSuffix", ...]
// or
"runArguments": ["--appIdSuffix=customAppIdSuffix", ...]
```

## iOS Applications

### iOS Devices

Debugging on a physical iOS device requires the following setup:

1. **Install ios-deploy:**
   ```bash
   brew install ios-deploy
   ```

2. **Install a valid iOS development certificate** in Xcode

3. **Configure your `launch.json`:**
   - Set `target` to `"device"`
   - To specify a particular device, set `target` to `<iOS device name/udid>`
   - Alternatively, use `runArguments` to specify the device:
     ```json
     "runArguments": ["--device", "My iPhone"]
     ```

4. **Start debugging:**
   - Select **"Debug iOS"** from the Configuration dropdown
   - Press **F5**

5. **Enable remote debugging:**
   - Shake your device to open the development menu
   - Select **"Debug JS Remotely"**

### Custom Scheme for iOS Apps

To use a custom scheme for your iOS application, pass it via `runArguments`:

```json
"runArguments": ["--scheme", "customScheme", ...]
// or
"runArguments": ["--scheme=customScheme", ...]
```

> **Note:** If you specify the scheme in `runArguments`, it will override the `scheme` configuration parameter value if one is set.

### iOS Direct Debugging

The extension provides experimental support for iOS direct debugging, which allows debugging without the Chrome DevTools bridge. This feature is currently supported only on physical iOS devices.

**References:**
- [react-native-community/discussions-and-proposals#40](https://github.com/react-native-community/discussions-and-proposals/issues/40)
- [react-native-community/discussions-and-proposals#206](https://github.com/react-native-community/discussions-and-proposals/issues/206)

**Setup:**

1. Install [Homebrew](https://brew.sh) on your Mac
2. Install required tools:
   ```bash
   brew install ideviceinstaller ios-webkit-debug-proxy
   ```

**Debug Configurations:**

**Launch Direct iOS:**
```json
{
  "name": "Debug Direct iOS - Experimental",
  "cwd": "${workspaceFolder}",
  "type": "reactnativedirect",
  "request": "launch",
  "platform": "ios",
  "port": 9221,
  "target": "device"
}
```

**Attach to Direct iOS:**
```json
{
  "name": "Attach to the React Native iOS - Experimental",
  "cwd": "${workspaceFolder}",
  "type": "reactnativedirect",
  "request": "attach",
  "platform": "ios",
  "port": 9221
}
```

### iOS Hermes Debugging

To enable Hermes for iOS:

1. Edit `ios/Podfile`:
   ```diff
   -  use_react_native!(:path => config[:reactNativePath])
   +  use_react_native!(:path => config[:reactNativePath], :hermes_enabled => true)
   ```

2. Run pod install:
   ```bash
   cd ios && pod install
   ```

3. Use the **"Debug iOS Hermes - Experimental"** configuration:
   ```json
   {
     "name": "Debug iOS Hermes - Experimental",
     "cwd": "${workspaceFolder}",
     "type": "reactnativedirect",
     "request": "launch",
     "platform": "ios"
   }
   ```

## Expo Applications

This extension provides comprehensive support for debugging Expo applications, whether created with Expo CLI or `create-react-native-app`.

### Prerequisites

1. Follow the [Expo CLI Quickstart instructions](https://reactnative.dev/docs/environment-setup)
2. **Android SDK is required** — Install it using the [React Native CLI Quickstart guide](https://reactnative.dev/docs/environment-setup)
3. Install the [Expo Go app](https://getexponent.com/) on your target device or emulator
4. Install Expo CLI globally:
   ```bash
   npm install -g expo-cli
   ```

Verify your setup with:
```bash
npx react-native doctor
```

### Debug on Expo Go

If you're using [Expo Go](https://expo.dev/expo-go), follow these steps:

1. Open your project in VS Code with this extension installed
2. Create a debug configuration (see [Debugging React Native applications](#debugging-react-native-applications))
3. Select **"Debug in Exponent"** from the debug dropdown and start debugging
4. Wait for dependencies to be configured — the extension will automatically install [`Expo Development Library (xdl)`](https://www.npmjs.com/package/xdl) on first use
5. **Expo Account Setup:**
   - If you haven't used Expo on this system, you'll be prompted for an Expo username and password
   - Expo accounts enable cloud services — [learn more](https://docs.expo.io/versions/latest/workflow/how-expo-works/)
   - Creating a new account doesn't require email, but passwords cannot be recovered
   - To work locally without an account, set `expoHostType` in your debug configuration to `"lan"` or `"local"`
6. Once the packager starts, a QR code will appear in a separate tab — scan it with Expo Go
7. After the app loads, [open the developer menu](https://reactnative.dev/docs/debugging#accessing-the-in-app-developer-menu) and tap **"Debug JS Remotely"**

   ![React Native developer menu](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/enable-remote-debug.png)

### Debug on expo-dev-client

To debug using [expo-dev-client](https://docs.expo.dev/development/getting-started/):

1. Open your project in VS Code with this extension installed
2. Install expo-dev-client:
   ```bash
   npx expo install expo-dev-client
   ```
3. Build your app in development mode:
   ```bash
   eas build --profile development --platform all
   ```
   Replace `--platform all` with `android` or `ios` for platform-specific builds (iOS requires a development account)
4. Download and install the build to your device or simulator
5. Start Metro with dev client:
   ```bash
   npx expo start --dev-client
   ```
6. Open the dev menu (`CMD+D` on iOS / `Ctrl+M` on Android) and enable local devtools
7. Wait for Chrome/Edge DevTools to show "Status: Debugger session active", then close the browser DevTools
8. Add the attach configuration to `.vscode/launch.json`:
   ```json
   {
     "configurations": [
       {
         "name": "Attach to Hermes application",
         "request": "attach",
         "type": "reactnativedirect",
         "cwd": "${workspaceFolder}"
       }
     ]
   }
   ```
9. Run the **"Attach"** command in the debug tab

> **Tip:** If breakpoints don't work, reload the app from Metro to refresh the debug session and resolve conflicts between browser DevTools and VS Code debugger.

### Debug on Expo Web

Expo supports running applications in web browsers using [react-native-web](https://necolas.github.io/react-native-web/). This allows testing without Android emulators, iOS simulators, or physical devices.

**Setup:**

1. Open your project in VS Code with this extension installed
2. Install required packages:
   ```bash
   npx expo install react-dom react-native-web
   ```
   > Note: `@expo/webpack-config` is deprecated from Expo 49 onwards
3. Add Expo Web debugging configuration to `launch.json`:
   ```json
   {
     "configurations": [
       {
         "name": "Debug Expo Web - Experimental",
         "request": "launch",
         "type": "reactnativedirect",
         "cwd": "${workspaceFolder}",
         "platform": "expoweb",
         "browserTarget": "chrome",
         "url": "http://localhost:8081"
       }
     ]
   }
   ```
4. Start debugging

### Configuring Expo

The extension supports running both Expo-created applications and pure React Native applications through Expo. For pure React Native apps, you'll need to add the `expo` package:

```bash
npm install expo --save-dev
```

Both scenarios use the `app.json` configuration file in your project root.

**Automatic Configuration:**

When running **"Debug in Exponent"** or commands like **"Run in Exponent"** or **"Publish to Exponent"**, the extension will automatically create or update `app.json` with basic configuration:

```json
{
  "expo": {
    "slug": "MyApp",
    "name": "MyApp",
    "sdkVersion": "31.0.0",
    "entryPoint": ".vscode\\exponentIndex.js"
  },
  "name": "MyApp"
}
```

For the complete list of configuration options, see the [official Expo documentation](https://docs.expo.io/versions/latest/workflow/configuration).

**Entry Point Configuration:**

For pure React Native apps, the extension creates `.vscode/exponentIndex.js` which points to your app's entry point (`index.js`, `index.android.js`, or `index.ios.js`).

To change your entry point, delete `.vscode/exponentIndex.js` and restart your debugging session.

> **Note:** The extension caches the Expo SDK version used by your project to avoid reinstalling it on every run. To update the SDK version based on your React Native version, restart VS Code. If issues persist, please open an issue.

### Expo Hermes

Expo supports the Hermes engine, and **Hermes is the default JavaScript engine starting with Expo SDK 48**. SDK 47 and lower versions will no longer be supported in future releases. We strongly recommend upgrading to Expo SDK 48 or newer.

**Enable/Disable Hermes:**

Add or remove `"jsEngine": "hermes"` in your `app.json`:

```json
{
  "expo": {
    "jsEngine": "hermes"
  }
}
```

After changing the engine setting, rebuild your application:
```bash
eas build
```

> **Note:** You may need a developer account to run `eas build`. For more information and limitations, see the [Expo Hermes documentation](https://docs.expo.dev/guides/using-hermes/).

## React Native for Windows

### Launching and Debugging Windows Applications

Before debugging React Native for Windows applications, ensure your development environment meets [the official system requirements](https://microsoft.github.io/react-native-windows/docs/rnw-dependencies).

**Debug Configuration:**

Set the `platform` to `"windows"` in your `launch.json`:

```json
{
  "name": "Debug Windows",
  "cwd": "${workspaceFolder}",
  "type": "reactnative",
  "request": "launch",
  "platform": "windows"
}
```

### Attaching to a Running Windows Application

1. Add the **"Attach to packager"** configuration to `.vscode/launch.json`:
   ```json
   {
     "name": "Attach to packager",
     "cwd": "${workspaceFolder}",
     "type": "reactnative",
     "request": "attach"
   }
   ```

2. **(Optional)** Start Metro packager:
   - Use the **"React Native: Start Packager"** command, or
   - Run `npx react-native start` in the terminal

3. Select **"Attach to packager"** and click the play button (the extension will start Metro automatically if it's not running)

4. Launch your React Native Windows application with remote debugging enabled

The extension will attach to your running application.

For more setup information, see the [React Native for Windows Getting Started guide](https://microsoft.github.io/react-native-windows/docs/getting-started).

### Windows Hermes Debugging

Follow [the official guide](https://microsoft.github.io/react-native-windows/docs/hermes#hermes-on-windows) to enable Hermes for Windows applications.

**Debug Configuration:**

```json
{
  "name": "Debug Windows Hermes - Experimental",
  "request": "launch",
  "type": "reactnativedirect",
  "cwd": "${workspaceFolder}",
  "platform": "windows"
}
```

## React Native for macOS

### Debugging macOS Applications

Set the `platform` to `"macos"` in your `launch.json`:

```json
{
  "name": "Debug macOS",
  "cwd": "${workspaceFolder}",
  "type": "reactnative",
  "request": "launch",
  "platform": "macos"
}
```

### Attaching to a Running macOS Application

Use the default **"Attach to packager"** configuration. Ensure your application is in remote debugging mode:

```json
{
  "name": "Attach to packager",
  "cwd": "${workspaceFolder}",
  "type": "reactnative",
  "request": "attach"
}
```

For setup instructions, see the [React Native for macOS Getting Started guide](https://microsoft.github.io/react-native-windows/docs/rnm-getting-started).

### macOS Hermes Debugging

Follow [the official guide](https://microsoft.github.io/react-native-windows/docs/hermes#available-on-macos) to enable Hermes for macOS applications.

**Debug Configuration:**

```json
{
  "name": "Debug macOS Hermes - Experimental",
  "request": "launch",
  "type": "reactnativedirect",
  "cwd": "${workspaceFolder}",
  "platform": "macos"
}
```

## Debug Out of React Native Project Directory

If your project structure includes shared code outside the React Native project directory:

```
common
└── utils.ts
app
├── src/
└── metro.config.js
```

Importing from the common folder may cause Metro bundling errors:

```javascript
import { commonFunction } from "../../common/utils";
// Error: Unable to resolve module `../../common/utils`
```

**Solution:**

1. **Configure extra node modules and watch folders** in `metro.config.js`:
   ```javascript
   const path = require('path');
   
   const extraNodeModules = {
     common: path.resolve(__dirname + "/../common"),
   };
   
   const watchFolders = [path.resolve(__dirname + "/../common")];
   ```

2. **Add to Metro config:**

   **For React Native <= 0.72.0:**
   ```javascript
   module.exports = {
     resolver: {
       extraNodeModules,
     },
     watchFolders,
   };
   ```

   **For React Native >= 0.72.0:**
   ```javascript
   const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
   
   const config = {
     resolver: {
       extraNodeModules,
     },
     watchFolders,
   };
   
   module.exports = mergeConfig(getDefaultConfig(__dirname), config);
   ```

3. **Update imports:**
   ```javascript
   import { commonFunction } from "common/utils";
   ```

Metro will now resolve modules from the common folder correctly.

## TypeScript and Haul

### Sourcemaps

The debugger uses sourcemaps to map bundled code back to your original source files. Sometimes sourcemaps aren't generated correctly, requiring manual overrides.

**Source Map Path Overrides:**

The `sourceMapPathOverrides` configuration maps source paths from the sourcemap to their actual locations on disk. This is useful when sourcemaps are inaccurate or can't be fixed in the build process.

The left side is a pattern (supports wildcards) tested against `sourceRoot + sources` in the sourcemap. If it matches, the file is resolved to the right side path (must be absolute).

**Examples:**

```javascript
// webRoot = /Users/me/project
"sourceMapPathOverrides": {
  "webpack:///./~/*": "${webRoot}/node_modules/*",
  // Example: "webpack:///./~/querystring/index.js" 
  //   -> "/Users/me/project/node_modules/querystring/index.js"
  
  "webpack:///./*": "${webRoot}/*",
  // Example: "webpack:///./src/app.js" 
  //   -> "/Users/me/project/src/app.js"
  
  "webpack:///*": "*",
  // Example: "webpack:///project/app.ts" 
  //   -> "/project/app.ts"
  
  "webpack:///src/*": "${webRoot}/*"
  // Example: "webpack:///src/app.js" 
  //   -> "/Users/me/project/app.js"
}
```

### Haul Debugging

The extension supports attaching to [Haul packager](https://callstack.github.io/haul/)-based applications. Use the **"Attach to packager"** scenario to debug Haul-based apps. Launch scenarios are not currently supported. See [this issue](https://github.com/microsoft/vscode-react-native/issues/883) for details.

**Setup:**

Follow the [Haul Getting Started guide](https://github.com/callstack/haul#getting-started) to configure your React Native application.

**Legacy Haul Support:**

If you're using the [legacy version](https://github.com/callstack/haul/tree/legacy) of Haul instead of Metro, you may need to add `sourceMapPathOverrides` to your `launch.json`:

```json
{
  "sourceMapPathOverrides": {
    "webpack:///./~/*": "${workspaceRoot}/node_modules/*",
    "webpack:///./*": "${workspaceRoot}/*",
    "webpack:///*": "*"
  }
}
```

## Debugger Configuration Properties

Complete reference of all configuration properties available in `launch.json`:

| Property                    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Type       | Default                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------- |
| `cwd`                       | Path to the project root folder                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `string`   | `${workspaceFolder}`         |
| `sourceMaps`                | Enable JavaScript source maps to map bundled code to original sources                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `boolean`  | `true`                       |
| `sourceMapPathOverrides`    | Mappings to rewrite source file locations from sourcemap to disk locations. See [Sourcemaps](#sourcemaps) for details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `object`   | n/a                          |
| `sourceMapRenames`          | Use the "names" mapping in sourcemaps. Requires requesting source content, which may slow debugging                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `boolean`  | `false`                      |
| `enableDebug`               | Enable debug mode. Set to `false` to launch without debugging                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `boolean`  | `true`                       |
| `webkitRangeMin`, `webkitRangeMax` | Port range for [ios-webkit-debug-proxy](https://github.com/google/ios-webkit-debug-proxy) to find devices in Direct iOS debug configuration                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `number`   | `9223`, `9322`               |
| `trace`                     | Logging level for debugger process. Useful for diagnostics. Set to `"Trace"` to see all debugger logs in the Debug Console                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `string`   | `"log"`                      |
| `address`                   | TCP/IP address of packager to attach to                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `string`   | `"localhost"`                 |
| `port`                      | Port of packager to attach to                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `number`   | `8081`                       |
| `remoteRoot`                | Source root on the remote host                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `string`   | `null`                       |
| `localRoot`                 | Local source root corresponding to `remoteRoot`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `string`   | `${workspaceFolder}`         |
| `skipFiles`                 | Array of file/folder names or glob patterns to skip when debugging                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | `array`    | `[]`                         |
| `debuggerWorkerUrlPath`     | Override path to the app debugger worker. If you get 404 errors for `debuggerWorker.js`, change this value (the `"debugger-ui"` part will be replaced with your value)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `string`   | `"debugger-ui/"`             |
| `platform`                  | Target platform. Values: `android`, `ios`, `exponent`, `windows`, `macos`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `string`   | n/a                          |
| `target`                    | Target to run on. Values: `simulator`, `device`, `<iOS device name/udid>`, [`<Android device id>`](https://github.com/react-native-community/cli/blob/master/docs/commands.md#--deviceid-string), `<Android emulator AVD name>`. If `simulator` or `device`, a quick pick will show available targets. If multiple targets exist, the selected one will update `launch.json`. Single targets are selected automatically. For Android emulators, ensure `emulator` is in `PATH` | `string`   | `"simulator"`                |
| `logCatArguments`           | Arguments for LogCat (output appears in an Output Channel). Example: `[":S", "ReactNative:V", "ReactNativeJS:V"]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `array`    | `["*:S", "ReactNative:V", "ReactNativeJS:V"]` |
| `runArguments`              | Arguments passed to `react-native run-<platform>` (overrides all other configuration parameters)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `array`    | n/a                          |
| `launchActivity`            | Android activity to launch for debugging. Specifies [`--main-activity`](https://github.com/react-native-community/cli/blob/master/docs/commands.md#--main-activity-string) parameter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `string`   | `"MainActivity"`            |
| `expoHostType`              | Connection type for Expo debugging. Values:<ul><li>`tunnel` - Deploy via Expo cloud services</li><li>`lan` - Deploy via LAN</li><li>`local` - Debug on emulator/Android device without network</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `string`   | `"lan"`                      |
| `env`                       | Environment variables passed to debugger and `react-native run-<platform>`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | `object`   | `{}`                         |
| `envFile`                   | Absolute path to file containing environment variable definitions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `string`   | `${workspaceFolder}/.env`    |
| `variant`                   | Variant for `react-native run-android`. Example: `"devDebug"` specifies `--variant=devDebug`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `string`   | n/a                          |
| `scheme`                    | Scheme name for `react-native run-ios`. Example: `"devDebug"` specifies `--scheme=devDebug`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `string`   | n/a                          |
| `productName`               | iOS bundle display name. Example: `"AwesomeProject"` searches for `AwesomeProject.app`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `string`   | n/a                          |
| `jsDebugTrace`             | Enable trace collection for `vscode-js-debug` extension                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | `boolean`  | n/a                          |

# Customization

The extension offers extensive customization options to adapt to various React Native development scenarios.

## Debug in VS Code Workspace

The extension supports VS Code multi-root workspaces. If you have multiple React Native projects in a workspace, the extension will show a project selection list when starting the packager.

**Exclude Projects:**

You can exclude specific projects from the selection list:

1. Open Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`)
2. Select **"Preferences: Open Workspace Settings (JSON)"**
3. Add the following settings:

```json
{
  "settings": {
    "react-native.workspace.exclude": [
      "ProjectFolderName1",
      "ProjectFolderName2"
    ]
  }
}
```

> **Important:** Since folder selection is handled by VS Code, you must set excluded folders before the extension activates. If you add exclusions after activation, restart VS Code or reactivate the extension.

## Logging

The extension organizes logging into several output channels:

- **React Native** — Main extension channel collecting Metro Packager output and critical errors
- **Platform-specific channels** (spawned when launching):
  - **React Native: Run Android** — Includes LogCat monitor (filterable via debug configuration)
  - **React Native: Run iOS**
  - **React Native: Run macOS**
  - **React Native: Run Windows**
  - **React Native: Run Exponent**
- **Debug Console** — Application logs and debug adapter output (`console.log`, `std` outputs)
- **Extension debugger verbose logs** (only when `trace: "verbose"` is enabled):
  - **React Native Chrome Proxy** — Shows debugger communication
  - Enhanced Debug Console with debugging information
  - Global extension errors (controlled by VS Code, printed in Developer Tools)

**Configure Log Level:**

Set the global log level in VS Code Settings:

```json
{
  "react-native-tools": {
    "logLevel": "Trace"
  }
}
```

**Log Levels:**
- `None` — No logs
- `Error` — Errors only
- `Warning` — Warnings and errors
- `Info` — Informational messages (default)
- `Debug` — Debug information
- `Trace` — All logs

## Build APK and Generate Bundle

You can create VS Code tasks to build APK files and generate iOS/Android bundles.

**Example `tasks.json` for `react-native init` projects:**

Place this file in the `.vscode` folder:

```json
{
  "version": "2.0.0",
  "presentation": {
    "reveal": "always",
    "panel": "new"
  },
  "tasks": [
    {
      "label": "Build APK Debug",
      "group": "build",
      "type": "shell",
      "windows": {
        "command": "cd android; if($?) {./gradlew assembleDebug}"
      },
      "linux": {
        "command": "cd android && ./gradlew assembleDebug"
      },
      "osx": {
        "command": "cd android && ./gradlew assembleDebug"
      }
    },
    {
      "label": "Build APK Release",
      "group": "build",
      "type": "shell",
      "windows": {
        "command": "cd android; if($?) {./gradlew assembleRelease}"
      },
      "linux": {
        "command": "cd android && ./gradlew assembleRelease"
      },
      "osx": {
        "command": "cd android && ./gradlew assembleRelease"
      }
    },
    {
      "label": "Generate Android Bundle",
      "group": "build",
      "type": "shell",
      "command": "npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle"
    },
    {
      "label": "Generate iOS Bundle",
      "group": "build",
      "type": "shell",
      "command": "npx react-native bundle --platform ios --dev false --entry-file index.js --bundle-output ios/main.jsbundle"
    }
  ]
}
```

Learn more about [VS Code tasks](https://code.visualstudio.com/docs/editor/tasks) and [generating signed APKs](https://reactnative.dev/docs/signed-apk-android).

## Specifying Custom Arguments for `react-native run-*` Command

You can specify custom run arguments for `react-native run-<platform>` commands via VS Code settings:

```json
{
  "react-native.android.runArguments.simulator": [
    "--appFolder",
    "/Users/test/AwesomeProject/android/app",
    "--deviceId",
    "emulator-5555"
  ],
  "react-native.ios.runArguments.device": [
    "--project-path",
    "ios",
    "--device",
    "Max's iPhone"
  ]
}
```

> **Warning:** Custom run arguments override all other configuration parameters.

**List Available Devices:**

**iOS (macOS only):**
```bash
xcrun simctl list --json devices
```

**Android:**
```bash
adb devices
```

> **Note:** For iOS device debugging, ensure `ios-deploy` is installed globally:
> ```bash
> brew install ios-deploy
> ```

## Setting Up the React Native Packager

### Custom Port Configuration

To use a custom port for the Metro packager:

```json
{
  "react-native": {
    "packager": {
      "port": 9091
    }
  }
}
```

**iOS Configuration:**

If you change the port, you'll need to modify native code files for iOS devices and simulators. See [these instructions](https://childofcode.com/react-native-0-63-running-on-device-by-other-port-solution/).

**Android Configuration:**

1. Press `Ctrl+M` (Windows/Linux) or `Cmd+M` (macOS) in the emulator
2. Go to **"Dev Settings"**
3. Set **"Debug server host for device"** to `localhost:<yourPortNumber>`
4. Reload the application (press `R` twice)

**Hermes Port Configuration:**

For Hermes debugging, modify `metro.config.js`:

**React Native <= 0.72.0:**
```javascript
module.exports = {
  server: {
    port: 9091,
  },
};
```

**React Native >= 0.72.0:**
```javascript
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const config = {
  server: {
    port: 9091,
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
```

<details>
<summary>Visual Guide: Port Setup Instructions</summary>

![Select dev menu](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/select-dev-menu.png)

![Dev menu setup custom host](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/dev-menu-setup-custom-host.png)

![Custom host and port](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/custom-host-and-port.png)

</details>

> **Note:** Some React Native features hard-code the default port. See [this issue](https://github.com/facebook/react-native/issues/9145) for details.

### Custom Environment Variables

The extension supports passing custom environment variables to the Metro Packager process.

**Method 1: `.env` File**

Create a `.env` file in your project root:

```env
VARIABLE1_NAME=variable1_value
VARIABLE2_NAME=variable2_value
```

Variables in `.env` can override `process.env` variables for the Packager process.

**Method 2: Debug Configuration**

Pass environment variables via `env` and `envFile` in `launch.json`:

```json
{
  "env": {
    "NODE_ENV": "development",
    "API_URL": "http://localhost:3000"
  },
  "envFile": "${workspaceFolder}/.env.development"
}
```

Variables from `env` and `envFile` take precedence over `.env` file variables.

## Change Project Root

If your React Native project is located in a subfolder, specify it using `react-native-tools.projectRoot`:

```json
{
  "react-native-tools": {
    "projectRoot": "./your/react-native/project"
  }
}
```

You can use either absolute or relative paths.

## Configure an Android LogCat Monitor

There are two ways to configure LogCat filtering:

### Method 1: Debug Configuration

Add `logCatArguments` to your debug scenario in `launch.json`:

```json
{
  "name": "Debug Android",
  "cwd": "${workspaceFolder}",
  "type": "reactnative",
  "request": "launch",
  "platform": "android",
  "logCatArguments": ["ReactNativeJS:V"]
}
```

### Method 2: VS Code Settings

For LogCat Monitor launched from Command Palette, configure in `settings.json`:

```json
{
  "react-native.android.logCatArguments": [
    "*:S",
    "ReactNative:V",
    "ReactNativeJS:V"
  ]
}
```

**Understanding LogCat Filtering:**

The extension launches LogCat with the `-s` flag and appends your filters as arguments. Learn more about [LogCat filtering](https://developer.android.com/studio/command-line/logcat#filteringOutput).

## Configure Dependencies Versions for Debugging Expo Projects

The extension requires additional dependencies for Expo debugging (`xdl`, `@expo/metro-config`). These are installed automatically on first use.

**Customize Versions:**

Configure dependency versions in `settings.json`:

```json
{
  "react-native.expo.dependencies": {
    "xdl": "59.2.0",
    "@expo/metro-config": "0.2.0",
    "@expo/ngrok": "^4.1.0"
  }
}
```

> **Note:** Restart VS Code after changing dependency versions. The extension will download new versions on the next Expo debugging session.

## Configure Custom Key Bindings for Extension Commands

The extension provides context variables for conditional key bindings:

| Context Variable                      | Feature           |
| ------------------------------------- | ----------------- |
| `isRNPackagerRunning`                 | Metro packager    |
| `isRNTNetworkInspectorRunning`        | Network inspector |

**Example Configuration:**

Configure the same key binding for Start/Stop Packager:

```json
{
  "key": "ctrl+shift+p",
  "command": "reactNative.startPackager",
  "when": "!isRNPackagerRunning"
},
{
  "key": "ctrl+shift+p",
  "command": "reactNative.stopPackager",
  "when": "isRNPackagerRunning"
}
```

![Custom keybindings example](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/custom-keybindings.png)

## Configure Custom Colors for Extension Output Logs

The extension provides custom TextMate tokens for styling output logs:

| Scope                  | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `rnt.output.string`   | Single and double quoted strings                |
| `rnt.output.url`      | Links, email addresses, IP addresses, filepaths |
| `rnt.output.timestamp` | Date and time values                            |
| `rnt.output.numeric`  | Constant decimal numbers                        |
| `rnt.output.process`  | Process logs (npm, bundle, build tasks)        |
| `rnt.output.error`    | Errors, exceptions, failures, and stack traces  |
| `rnt.output.warn`     | Warning messages                                |
| `rnt.output.info`     | Informational messages                         |
| `rnt.output.debug`    | Debug messages                                  |
| `rnt.output.verbose`  | Verbose messages                                |
| `rnt.output.constant` | Values like `true`, `false`, `null`, `undefined`, `NaN` |
| `rnt.output.success`   | Success messages (e.g., "BUILD SUCCESSFUL")    |

**Customize Colors:**

Add to `settings.json`:

```json
{
  "editor.tokenColorCustomizations": {
    "textMateRules": [
      {
        "scope": "rnt.output.string",
        "settings": {
          "foreground": "#c57ca0",
          "fontStyle": "bold"
        }
      },
      {
        "scope": "rnt.output.error",
        "settings": {
          "foreground": "#ff6b6b"
        }
      },
      {
        "scope": "rnt.output.success",
        "settings": {
          "foreground": "#51cf66"
        }
      }
    ]
  }
}
```

# Element Inspector

The extension integrates with React DevTools to provide an Element Inspector for examining your application's component tree.

## Installation

Install React DevTools globally:

```bash
npm install -g react-devtools
```

## Integration with React Native Inspector

### In-App Inspector

1. Open the in-app developer menu in your running application
2. Select **"Show Element Inspector"**
3. An overlay appears allowing you to tap UI elements and view their information

![Element inspector usage](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/element-inspector-usage.gif)

### VS Code Integration

Use the **"Run Element Inspector"** command from the Command Palette to launch React DevTools within VS Code. The inspector enters a special collapsed mode, using DevTools as the primary UI. Clicking elements in the emulator highlights corresponding components in DevTools:

![Element inspector with UI](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/element-inspector-with-ui.png)

# Network Inspector

The Network Inspector allows you to monitor and inspect all outgoing network traffic from your React Native applications directly within VS Code.

![Network Inspector](https://github.com/microsoft/vscode-react-native/raw/HEAD/resources/images/network-inspector.png)

## Requirements

Before using the Network Inspector, ensure your system meets these requirements:

- **OpenSSL** — Installed and added to PATH:
  - **Windows:** `choco install openssl`
  - **macOS:** `brew install openssl`
  - **Linux:** `sudo apt-get install openssl`
- **idb** (macOS only) — Required for iOS physical devices:
  - Install from [fbidb.io](https://fbidb.io/docs/installation/)

**Flipper Integration:**

The Network Inspector uses Flipper plugin functionality. Ensure Flipper is integrated into your React Native application. Follow [this guide](https://fbflipper.com/docs/getting-started/react-native/) to integrate Flipper.

## Usage

### Starting the Network Inspector

1. Run the **"React Native: Run Network Inspector"** command from the Command Palette
2. When a React Native application is detected and connected, VS Code DevTools will open automatically
3. Alternatively, open DevTools manually:
   - Go to **Help** → **Toggle Developer Tools**
   - Open the **Console** tab
4. Network requests will appear in the Console

### Stopping the Network Inspector

Run the **"React Native: Stop Network Inspector"** command from the Command Palette.

> **Note:** The Network Inspector currently does not support Expo applications.

## Network Inspector Logs Theme

Configure the color theme for Network Inspector logs in VS Code Settings:

```json
{
  "react-native-tools.networkInspector.consoleLogsColorTheme": "Dark"
}
```

Available themes: `"Dark"` or `"Light"`.

# Developing Inside a Docker Container

The extension supports [VS Code Remote Development](https://code.visualstudio.com/docs/remote/remote-overview) features on Linux, allowing you to develop React Native applications inside Docker containers.

## Prerequisites

1. Follow the [VS Code Dev Containers documentation](https://code.visualstudio.com/docs/devcontainers/containers)
2. Install the [Remote Development extension pack](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.vscode-remote-extensionpack) (recommended)

## Setup

You can use the [official React Native Docker image](https://hub.docker.com/r/reactnativecommunity/react-native-android) provided by the [react-native-community](https://github.com/react-native-community/docker-android).

### Steps for Android Device Debugging

1. **Create Dev Container Configuration:**

   In your React Native project, create the following structure:
   ```
   .devcontainer
   ├── devcontainer.json
   └── Dockerfile
   ```

2. **Create Dockerfile:**

   Extend the official React Native Docker image:
   ```dockerfile
   FROM reactnativecommunity/react-native-android:latest

   RUN npm install -g expo-cli react-native-cli
   ```

3. **Configure `devcontainer.json`:**

   ```json
   {
     "name": "React Native Android Container",
     "context": "..",
     "dockerFile": "Dockerfile",
     "runArgs": [
       "--privileged",
       "--net",
       "host",
       "-v",
       "/dev/bus/usb:/dev/bus/usb"
     ],
     "customizations": {
       "vscode": {
         "settings": {
           "terminal.integrated.shell.linux": null
         },
         "extensions": [
           "msjsdiag.vscode-react-native"
         ]
       }
     }
   }
   ```

   **Configuration Notes:**
   - `--privileged` — Grants all container capabilities
   - `--net host` — Forwards all host machine ports
   - `-v /dev/bus/usb:/dev/bus/usb` — Mounts USB devices for Android debugging

4. **Open in Container:**

   - Open Command Palette
   - Run **"Dev Containers: Open Folder in Container"**

5. **Connect Device and Debug:**

   Connect your Android device via USB and start debugging as you would on a local machine.

> **Limitation:** Docker Container development currently works on Linux only. macOS and Windows use Virtual Machine tools that may have issues with USB forwarding for mobile devices.

# Contributing

We welcome contributions! Please see our [contributing guide](https://github.com/microsoft/vscode-react-native/blob/HEAD/CONTRIBUTING.md) for information on how to get started.

# Known Issues

Here are common known issues and their solutions:

| Issue                                                      | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Debugger doesn't stop at breakpoints                      | Breakpoints require properly configured sourcemaps. For TypeScript projects, ensure sourcemaps are set up correctly (see Getting Started). Similar issues may occur with React Native `0.58.*` in special cases (see [#928](https://github.com/microsoft/vscode-react-native/issues/928), [#907](https://github.com/microsoft/vscode-react-native/issues/907)). Updating `react` and `react-native` to newer versions usually resolves this. On Linux, ensure the project folder is not a symbolic link, as this can cause sourcemap issues (see [#1456](https://github.com/microsoft/vscode-react-native/issues/1456)) |
| 'adb: command not found'                                   | Add the Android SDK platform-tools directory (containing `adb`) to your system PATH. The ADB executable is located in a subdirectory with your other Android SDK files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Targeting iPhone 6 doesn't work                           | This was a known React Native issue ([#5850](https://github.com/facebook/react-native/issues/5850)) that has been fixed. Upgrade your React Native version                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Can't communicate with socket pipe                         | (Linux only) If you have two workspaces open that differ only in case, the extension may fail to communicate effectively                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| "Add configuration" button doesn't work                   | Manually add JSON configuration to `launch.json`. See [#985](https://github.com/microsoft/vscode-react-native/issues/985) for details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Error: `None of these files exist: *.vscode/exponentIndex` | On some project configurations (especially macOS), first-time Expo runs may fail. Resolve by adding `module.exports.watchFolders = ['.vscode'];` to your Metro config. This helps Metro find the custom entry point generated by the extension. See [#1327](https://github.com/microsoft/vscode-react-native/issues/1327) for details                                                                                                                                                                                                                                                                                                                                |
| High CPU load when starting Expo debugging                 | You may see a notification: *"The extension 'React Native Tools' took a very long time to complete its last operation"*. This occurs because the `xdl` package (used for Expo debugging) is large and may cause high CPU load during initial import. This is normal and should only happen on first use                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

For a complete list of active and resolved issues, visit [Known Issues on GitHub](https://github.com/microsoft/vscode-react-native/issues?q=is%3Aissue+label%3Aknown-issues).

# Telemetry Reporting

The VS Code React Native extension collects anonymous usage data to help improve our products and services. This data is sent to Microsoft and helps us understand how the extension is used.

**Privacy:** Read our [privacy statement](https://www.visualstudio.com/en-us/dn948229) to learn more about what data is collected and how it's used.

**Opt Out:** If you prefer not to send usage data, edit the `VSCodeTelemetrySettings.json` file at `~/.vscode-react-native` and set `optIn: false`:

```json
{
  "optIn": false
}
```

# Code of Conduct

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/). For more information, see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/) or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with questions or comments.
