# React HandsOn 3 - Documentation / README

This project is a React.js application developed using:

* React.js
* Vite
* CSS

The project demonstrates:

* React functional components
* Search functionality
* Props
* Dynamic rendering
* Reusable UI components
* Country listing application

---

# Project Overview

This is a Country Search/List application built using React.

Users can:

* View country cards
* Search countries dynamically
* Filter displayed countries
* Understand component-based React architecture

The project focuses on:

* Component communication
* Search filtering
* State management
* Dynamic UI rendering

---

# Folder Structure

```text id="u7j2ka"
react-handson-3/
│
├── public/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   │   └── react.svg
│   │
│   ├── components/
│   │   ├── CountryCard.jsx
│   │   ├── CountryList.jsx
│   │   └── SearchBar.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
└── node_modules/
```

---

# Technologies Used

* React.js
* Vite
* JavaScript
* JSX
* CSS3

---

# Features

* Country listing
* Search functionality
* Dynamic filtering
* Reusable components
* Responsive UI structure
* Component communication using props

---

# Installation Steps

# Step 1: Clone Repository

```bash id="5x7nqa"
git clone <repository-link>
```

---

# Step 2: Move into Project Folder

```bash id="w9d3ol"
cd react-handson-3
```

---

# Step 3: Install Dependencies

```bash id="v2k6ry"
npm install
```

This installs all required packages.

---

# Step 4: Start Development Server

```bash id="m4u8cb"
npm run dev
```

---

# Step 5: Open Browser

Vite generates a local URL such as:

```text id="g1q4xa"
http://localhost:5173
```

Open it in browser.

---

# Main Files Explanation

# main.jsx

## Purpose

Entry point of React application.

Responsible for:

* Rendering React app
* Connecting App component to DOM

Example:

```javascript id="l0w5ns"
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
```

---

# App.jsx

## Purpose

Main parent component.

Responsible for:

* Managing application layout
* Handling search functionality
* Passing data to child components

Usually contains:

* Country data
* Search state
* Filter logic

---

# App.css

## Purpose

Contains styling for:

* Layout
* Country cards
* Search bar
* Containers
* Responsive sections

---

# index.css

## Purpose

Global CSS styles.

Used for:

* Body styling
* Font styling
* Global reset styles

---

# Components Folder

Contains reusable React components.

---

# CountryCard.jsx

## Purpose

Displays individual country information.

Usually displays:

* Country name
* Flag
* Region/details

Reusable card component.

Example:

```jsx id="p3x7ko"
<CountryCard country={country} />
```

---

# CountryList.jsx

## Purpose

Displays list of countries.

Responsible for:

* Mapping country array
* Rendering multiple CountryCard components

Example:

```javascript id="o6t1yb"
countries.map((country) => (
   <CountryCard />
))
```

---

# SearchBar.jsx

## Purpose

Handles country search input.

Responsible for:

* Taking user input
* Updating search text
* Triggering filtering logic

Concepts used:

* Event handling
* Controlled input fields

Example:

```jsx id="e7m2tr"
<input type="text" />
```

---

# React Concepts Used

# Functional Components

The project uses React functional components.

Example:

```jsx id="h2u9fa"
function App() {
   return <h1>Hello React</h1>
}
```

---

# JSX

JSX allows writing HTML inside JavaScript.

Example:

```jsx id="z4q8yc"
<h1>Country Search</h1>
```

---

# Props

Props are used to pass data between components.

Example:

```jsx id="a5x1lr"
<SearchBar search={search} />
```

---

# State Management

Used for:

* Search text updates
* Dynamic filtering
* UI re-rendering

Example:

```javascript id="k7r3vw"
const [search, setSearch] = useState("")
```

---

# Event Handling

Used for:

* Search input changes
* Dynamic filtering

Example:

```jsx id="r9u6qe"
onChange={handleSearch}
```

---

# Dynamic Rendering

Country list updates automatically based on search input.

Example logic:

```javascript id="j4v8om"
filteredCountries.map()
```

---

# Vite

The project uses Vite as build tool.

Advantages:

* Fast development server
* Instant hot reload
* Lightweight setup

---

# package.json

Contains:

* Dependencies
* Scripts
* Project metadata

Important scripts:

```json id="t1w5yu"
"scripts": {
   "dev": "vite",
   "build": "vite build"
}
```

---

# Common Commands

# Install Dependencies

```bash id="x3r7op"
npm install
```

---

# Run Development Server

```bash id="y6t2kc"
npm run dev
```

---

# Build Production Version

```bash id="q8p4vn"
npm run build
```

---

# Preview Production Build

```bash id="m5u9ze"
npm run preview
```

---

# Styling Concepts Used

The project demonstrates:

* CSS layout styling
* Flexbox/Grid
* Card design
* Search bar styling
* Responsive alignment

---

# Learning Outcomes

By completing this project, you learn:

* React project setup
* Functional components
* JSX
* Props handling
* State management
* Search filtering
* Dynamic rendering
* Component communication
* UI design using CSS

---

# Future Improvements

* Add API integration
* Add country details page
* Add pagination
* Add dark mode
* Add responsive mobile design
* Add region/category filtering

---


# How to Run in VS Code

1. Open project in VS Code
2. Open terminal
3. Run:

```bash id="d8q4yr"
npm install
```

4. Start project:

```bash id="b6u1xe"
npm run dev
```

5. Open generated localhost URL in browser

---

# Important Note

The `node_modules` folder contains installed dependencies and is automatically generated after running:

```bash id="f2r8tn"
npm install
```

Vercel Link: https://reacthandson3.vercel.app/
