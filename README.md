# ngx-kit

**A modular collection of Angular UI components, directives, and utilities.**

[![npm version](https://img.shields.io/npm/v/ngx-kit)](https://www.npmjs.com/package/ngx-kit)
[![npm downloads](https://img.shields.io/npm/dm/ngx-kit)](https://www.npmjs.com/package/ngx-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

- **Documentation and live demo:** https://mr-samani.github.io/ngx-kit/
- **npm:** https://www.npmjs.com/package/ngx-kit
- **Source:** https://github.com/mr-samani/ngx-kit

## Why ngx-kit?

ngx-kit provides reusable building blocks for Angular applications without requiring an application to adopt a complete UI framework. Features are exposed through secondary entry points, so applications can import the pieces they actually use.

The library targets **Angular 22 or later** and RxJS 7.8 or later.
  
## Feature catalogue

| Entry point | Functionality |
| --- | --- |
| `ngx-kit/angle-selector` | Circular angle picker and input directive |
| `ngx-kit/box-shadow` | Visual CSS box-shadow editor |
| `ngx-kit/color-picker` | Color picker and input integration |
| `ngx-kit/core` | Shared overlay, direction, browser services, and utilities |
| `ngx-kit/data-table` | Typed data table, sorting, filtering, pagination, and column resizing |
| `ngx-kit/date-picker` | Calendar, date picker, and date-range picker |
| `ngx-kit/dialog` | Dialog service, component, and content directives |
| `ngx-kit/drag-resize` | Drag, drop-list, and resize primitives |
| `ngx-kit/dropzone` | File drop zone and upload integration |
| `ngx-kit/gradient-picker` | Gradient editor and input directive |
| `ngx-kit/grid-layout` | Draggable and resizable grid layout |
| `ngx-kit/image-editor` | Canvas-based crop and image adjustment |
| `ngx-kit/image-viewer` | Image viewer with zoom, pan, and toolbar actions |
| `ngx-kit/infinite-scroll` | IntersectionObserver-based infinite scrolling |
| `ngx-kit/lazy-i18n` | Signal-based translations and lazy route scopes |
| `ngx-kit/media-control` | Audio/video player with optional decoder extension points |
| `ngx-kit/menu` | Menus and context menus |
| `ngx-kit/message` | Alert and confirmation dialogs |
| `ngx-kit/notify` | Toast notifications |
| `ngx-kit/side-nav` | Responsive side navigation |
| `ngx-kit/time-picker` | Inline and input-attached time picker |
| `ngx-kit/tooltip` | Tooltip directive |
| `ngx-kit/virtual-scroll` | Signal-based virtual-scroll viewport |

See the [online documentation](https://mr-samani.github.io/ngx-kit/) and feature-specific READMEs for APIs, examples, and setup details.

## Installation

```bash
npm install ngx-kit
```

Import only the entry points your application needs. There is no all-components root barrel.

```ts
import { NgxDatepicker } from 'ngx-kit/date-picker';
import { NgxTooltip } from 'ngx-kit/tooltip';
```

Import shared styles once in the application's global stylesheet:

```scss
@import 'ngx-kit/styles/all.css';
```

Check the feature documentation for component-specific styles, configuration, and forms integration.

## Direction, themes, and forms

- Set `dir="rtl"` on the document root for right-to-left layouts.
- Configure the application's `color-scheme` for native light/dark color behavior where supported.
- Components implementing `ControlValueAccessor` can integrate with Angular Forms; check each feature's API for its value and validation behavior.

The exact theming, accessibility, and forms capabilities vary by feature. Consult the relevant feature README rather than assuming every component exposes the same options.

## Browser and SSR considerations

Some features rely on browser APIs such as DOM measurement, observers, Canvas, pointer events, or media elements. SSR behavior is feature-specific. Review the relevant documentation and test the components used by your application in its actual rendering and hydration setup.

## Development

This repository contains the library source and its Angular demo application.

```bash
npm install
npm run start
```

Build the library:

```bash
npm run build:lib
```

Run library tests:

```bash
npm run test:libs
```

Before publishing, inspect the generated `dist/ngx-kit` output and package contents.

## Contributing

Bug reports, focused feature requests, and pull requests are welcome. Please include a minimal reproduction for bugs and describe the Angular version, browser, expected behavior, and actual behavior.

## License

MIT. See [LICENSE](LICENSE).
