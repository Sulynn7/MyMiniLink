# 🔗 MyMiniLink

A minimalist, highly customizable multi-link profile page (Link-in-bio) designed to be a personal hub for social media, portfolios, and more.

## Live Demo
> **[Check out the live site here!](https://sulynn7.github.io/MyMiniLink/)**

## Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Development Tools:** Cursor AI, Git & GitHub

## Key Features
* **Customizable UI:** Users can change themes and update link cards directly from the browser.
* **JSON Export:** Easily export the current visual state into a `data.json` format for simple updates without a backend database.
* **Responsive Design:** Fully optimized for both desktop and mobile viewing.

## What I Learned & Challenges Solved

### 1. Handling State Without a Database
* **Challenge:** I wanted users to test different themes and link settings on the screen, but without a backend, refreshing the page would reset everything.
* **Solution:** I implemented a "Copy JSON" feature. This allows the administrator to visually configure the UI, export the state as JSON, and directly update the `data.json` file. It acts as a lightweight, database-free CMS.

### 3. Deployment with GitHub Pages
* **Challenge:** Understanding how static files are served to users, compared to how they work on a local machine.
* **Solution:** Successfully deployed the project using GitHub Pages. 