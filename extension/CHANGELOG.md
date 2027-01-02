# remotedev-redux-devtools-extension

## 3.2.13

### Patch Changes

- 7defcac: Stop accepting connections and messages from other extensions, and stop web pages from changing options in other tabs.

  - The Chrome and Edge manifests no longer declare `externally_connectable`, and the background script no longer listens on `onConnectExternal` or `onMessageExternal`.
  - The background script now ignores `OPTIONS` and `OPEN_OPTIONS` messages unless they come from the extension's own pages.

## 3.2.12

### Patch Changes

- Updated dependencies [3f90241]
- Updated dependencies [d61d31a]
- Updated dependencies [804e729]
- Updated dependencies [12849a4]
- Updated dependencies [804d6bd]
- Updated dependencies [6481386]
  - @redux-devtools/instrument@3.0.0
  - @redux-devtools/ui@3.0.0
  - @redux-devtools/slider-monitor@7.0.0
  - @redux-devtools/core@5.0.0
  - @redux-devtools/app@8.0.0
  - @redux-devtools/serialize@1.0.0
  - @redux-devtools/utils@4.0.0

## 3.2.11

### Patch Changes

- Updated dependencies [6163276]
  - @redux-devtools/app@7.0.0
  - @redux-devtools/slider-monitor@6.0.0
  - @redux-devtools/ui@2.0.0

## 3.2.10

### Patch Changes

- @redux-devtools/app@6.2.2

## 3.2.9

### Patch Changes

- Updated dependencies [91f21b2]
  - @redux-devtools/core@4.1.1
  - @redux-devtools/slider-monitor@5.1.1
  - @redux-devtools/utils@3.1.1
  - @redux-devtools/app@6.2.1

## 3.2.8

### Patch Changes

- Updated dependencies [6830118]
  - react-json-tree@0.20.0
  - @redux-devtools/app@6.2.0
  - @redux-devtools/slider-monitor@6.0.0
  - @redux-devtools/ui@1.4.0
  - @redux-devtools/core@4.1.0
  - @redux-devtools/utils@4.0.0

## 3.2.7

### Patch Changes

- b25bf13: Send state from background when monitor connects

## 3.2.6

### Patch Changes

- 50d7682: Fix DevTools from losing connection

## 3.2.5

### Patch Changes

- eb3ac09: Add logging to background service worker

## 3.2.4

### Patch Changes

- f1d6158: Fix mocking Chrome API for Electron

## 3.2.3

### Patch Changes

- fd9f950: Fix monitoring on opening panel
- e49708d: Fix manifest.json for Edge

## 3.2.1

### Patch Changes

- abd03a7: Fix: only send data to extension if DevTools are open

## 3.2.0

### Minor Changes

- 83b2c19: Upgrade to Manifest V3

## 3.1.11

### Patch Changes

- 73688e1: Fix releasing Firefox extension

## 3.1.10

### Patch Changes

- 2163bc3: Split large messages sent from background page to devpanel

## 3.1.9

### Patch Changes

- Updated dependencies [bbb1a40]
  - react-json-tree@0.19.0
  - @redux-devtools/slider-monitor@5.0.1
  - @redux-devtools/ui@1.3.2

## 3.1.8

### Patch Changes

- 191d419: Convert d3 packages to ESM
- Updated dependencies [191d419]
  - @redux-devtools/app@6.0.1

## 3.1.7

### Patch Changes

- Updated dependencies [5cfe3e5]
- Updated dependencies [decc035]
  - @redux-devtools/app@6.0.0
  - @redux-devtools/slider-monitor@5.0.0
  - @redux-devtools/core@4.0.0
  - @redux-devtools/utils@3.0.0

## 3.1.6

### Patch Changes

- Updated dependencies [158ba2c]
  - @redux-devtools/app@5.0.0

## 3.1.5

### Patch Changes

- 65205f90: Replace Action<unknown> with Action<string>
- Updated dependencies [65205f90]
  - @redux-devtools/app@4.0.1
  - @redux-devtools/core@3.13.2

## 3.1.4

### Patch Changes

- Updated dependencies [e57bcb39]
  - @redux-devtools/app@4.0.0

## 3.1.3

### Patch Changes

- bca76009: Fix missing CSS for code editor

## 3.1.2

### Patch Changes

- 64ed81b0: Fix extension in Firefox and Chrome Incognito

## 3.1.1

### Patch Changes

- d18525b5: Increase min-width of popup
- Updated dependencies [57751ff9]
  - @redux-devtools/app@3.0.0

## 3.1.0

### Minor Changes

- d54adb76: Option to sort State Tree keys alphabetically
  Option to disable collapsing of object keys

### Patch Changes

- @redux-devtools/app@2.2.2

## 3.0.19

### Patch Changes

- 450cde6e: Fix responsive layout

## 3.0.18

### Patch Changes

- Updated dependencies [81926f32]
  - react-json-tree@0.18.0
  - @redux-devtools/app@2.2.1

## 3.0.17

### Patch Changes

- 1aa6c4f7: Fix remounting root for devpanel

## 3.0.16

### Patch Changes

- 20ebf725: Remove source map from page wrap bundle

## 3.0.14

### Patch Changes

- 24f60a7a: bump min popup window width to 760px #1126 #1129

## 3.0.13

### Patch Changes

- Updated dependencies [8a7eae4]
  - react-json-tree@0.17.0
  - @redux-devtools/app@2.2.0
  - @redux-devtools/slider-monitor@4.0.0
  - @redux-devtools/ui@1.3.0
  - @redux-devtools/core@3.13.0
  - @redux-devtools/utils@2.0.0

## 3.0.12

### Patch Changes

- Updated dependencies [4891bf6]
  - @redux-devtools/core@3.12.0
  - @redux-devtools/slider-monitor@3.1.2
  - @redux-devtools/utils@1.2.1
  - @redux-devtools/app@2.1.4

## 3.0.11

### Patch Changes

- ab3c0e2: Avoid persisting the selected action index between sessions
- Updated dependencies [ab3c0e2]
- Updated dependencies [4c9a890]
  - @redux-devtools/app@2.1.3
  - react-json-tree@0.16.2

## 3.0.10

### Patch Changes

- 55cc37e: Fix filter to show state-controlled search value
- Updated dependencies [55cc37e]
  - @redux-devtools/app@2.1.2
