# React Frontend Learning Tracker

This document tracks all the React concepts and frontend features learned while building the FlowCRM Frontend.

## 0. High-Level Concept
**"React basically decomposes the pieces of a webpage into Components. And those components are code, with state tracking, that will return HTML code to populate a piece of the webpage."**

React components are essentially just **JavaScript functions**. 
- You feed them data (**Props**)
- You give them internal memory (**State**)
- In return, they spit out **JSX** (JavaScript XML). 

JSX looks identical to HTML but allows you to seamlessly weave your JavaScript variables and logic directly into the markup. When the state changes, React simply re-runs the function and updates only the necessary pieces of the actual webpage.

## 1. Components & Props
- Components are the building blocks of any React application. In this project, we separated logic into `ContactsPage`, `ContactsList`, and `ContactForm`.
- **Props (Properties)** are inputs passed down from parent components to child components to configure them. For example, `ContactsPage` passes an array of contacts down to `ContactsList` to render.

## 2. React Hooks: \`useState\` & \`useEffect\`
- **\`useState\`**: Allows components to keep track of dynamic data (state). When state changes, React automatically re-renders the component to reflect new data on screen. Use cases: Tracking whether data is loading, storing fetched contacts, holding form input values, and tracking errors.
- **\`useEffect\`**: Tells a component to execute code at specific points in its lifecycle (such as when the component first appears). We used it with an empty dependency array `[]` to fetch contacts from our API only once when `ContactsPage` loads.

## 3. Controlled Inputs
- In traditional HTML forms, the DOM stores its own data.
- React "Controlled Inputs" bind the input values directly to our `useState` variable, meaning React dictates exactly what is rendered at all times.
- We use an `onChange` handler to read every single keystroke, immediately duplicate the state, update the field, and rewrite the React State.

## 4. Fragments
- `<> ... </>` is a React Fragment.
- It groups multiple elements without rendering an extra `<div>` or wrapper node to the actual HTML DOM, keeping the inspector clean.

## 5. List Rendering & Keys
- In React, you use vanilla JavaScript arrays and `.map()` to iterate over data to display UI lists. 
- Elements created inside of a `.map()` block must have a unique `key` property. React uses these keys behind the scenes to determine which items changed, were added, or were removed, optimizing re-renders.
