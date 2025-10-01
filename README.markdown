# Elegant Gallery Frontend

## Overview
Elegant Gallery Frontend is the client-side application for the Elegant Gallery project, built using Next.js, React, and Tailwind CSS. This application provides a responsive and visually appealing interface for displaying gallery content, leveraging modern web technologies for a seamless user experience.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Scripts](#scripts)
- [Dependencies](#dependencies)
- [Development Dependencies](#development-dependencies)
- [License](#license)

## Prerequisites
Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (version 14.x or higher recommended)
- [npm](https://www.npmjs.com/) (included with Node.js)

## Installation
1. Clone the repository to your local machine:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Running the Application
To start the application, use one of the following commands:

- **Development mode**:
  ```bash
  npm run dev
  ```
  This starts the Next.js development server, typically accessible at `http://localhost:3000`.

- **Production build**:
  ```bash
  npm run build
  ```
  This creates an optimized production build of the application.

- **Production mode**:
  ```bash
  npm start
  ```
  This runs the built application, serving it in production mode.

## Scripts
The following scripts are available in the `package.json`:
- `npm run dev`: Starts the Next.js development server.
- `npm run build`: Builds the application for production.
- `npm start`: Runs the built application in production mode.
- `npm test`: Currently not implemented (displays an error message).

## Dependencies
- **@emotion/react**: ^11.11.1 - Library for writing CSS styles with JavaScript.
- **@emotion/styled**: ^11.11.0 - Styled components for Emotion.
- **@mui/icons-material**: ^5.14.18 - Material-UI icons for React.
- **@mui/material**: ^5.14.18 - Material-UI components for building user interfaces.
- **@reduxjs/toolkit**: ^1.9.7 - Toolkit for efficient Redux development.
- **axios**: ^1.6.2 - Promise-based HTTP client for making API requests.
- **next**: ^14.0.0 - React framework for server-side rendering and static site generation.
- **react**: ^18.2.0 - JavaScript library for building user interfaces.
- **react-dom**: ^18.2.0 - React package for working with the DOM.
- **react-masonry-css**: ^1.0.16 - React component for masonry grid layouts.
- **react-redux**: ^8.1.3 - Official React bindings for Redux.
- **tailwindcss**: ^3.3.5 - Utility-first CSS framework for styling.

## Development Dependencies
- **autoprefixer**: ^10.4.16 - PostCSS plugin to parse CSS and add vendor prefixes.
- **postcss**: ^8.4.31 - Tool for transforming CSS with JavaScript plugins.

## License
This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.