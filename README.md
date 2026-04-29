> **Note**
>
> This package is a project in the [Creating NPM Package book](https://amzn.to/4lifL3n).

# Thank You Tweet Button 002

An easy-to-use tweet button for saying thank you to @oluwatobiss.

This button auto-fills your tweet pop-up modal with a nicely worded thank you message.

## Features

- A button that posts a thank you message

## Live Demo

https://codesweetly.com

## Installation

This section shows how to install the Thank You Tweet Button 002 package.

### Using npm

```
npm install thank-you-tweet-button-002
```

### Using yarn

```
yarn add thank-you-tweet-button-002
```

### Using pnpm

```
pnpm add thank-you-tweet-button-002
```

## Usage

First, import the library's stylesheet. Then, import and use the components as shown below:

```jsx
import { TweetButton } from "thank-you-tweet-button-002";
import "thank-you-tweet-button-002/index.css";

function App() {
  return <TweetButton />;
}
```

### Why import the stylesheet?

The components rely on predefined CSS classes for styling. Importing the stylesheet once ensures consistent application of these styles across all components.

## Dependencies

- [React](https://github.com/facebook/react)

## Dev Dependencies

- [Vite](https://github.com/vitejs/vite)
- [Vitest](https://github.com/vitest-dev/vitest)
- [React Testing Library](https://github.com/testing-library/react-testing-library)
