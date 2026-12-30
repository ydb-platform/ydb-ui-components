# ydb-ui-components &middot; [![npm package](https://img.shields.io/npm/v/ydb-ui-components)](https://www.npmjs.com/package/ydb-ui-components) [![CI](https://img.shields.io/github/actions/workflow/status/ydb-platform/ydb-ui-components/.github/workflows/ci.yml?branch=main&label=CI&logo=github)](https://github.com/ydb-platform/ydb-ui-components/actions/workflows/ci.yml?query=branch:main)

A set of React components used in YDB interfaces.

## Install

React 18 or 19 and Gravity UI UIKit 8 are required.

```shell
npm install ydb-ui-components @gravity-ui/uikit@^8
```

## Theme and language

Import UIKit styles once and wrap the application in the UIKit provider.
The navigation tree uses the provider's language for empty and error states.

```tsx
import '@gravity-ui/uikit/styles/styles.css';
import {Provider} from '@gravity-ui/uikit';

<Provider theme="light" lang="en">
  <App />
</Provider>;
```

## Development

To start the dev storybook

```shell
npm run start
```
