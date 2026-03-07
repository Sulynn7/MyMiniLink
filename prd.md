# 📑 [PRD] MyMiniLink: Minimalist Multi-Link Profile Page

## 1. Project Overview
* **Project Name:** MyMiniLink
* **Description:** A clean and professional multi-link profile page to share all your important links in one place.
* **Type:** Static Web Application (Optimized for GitHub Pages)
* **Difficulty:** Beginner (HTML/CSS/JS)

## 2. User Scenario
* **Target:** Users who need a "Link-in-bio" solution for social media (Instagram, X, etc.).
* **Goal:** To provide a single, aesthetically pleasing entry point for various social profiles and portfolios.
* **Value:** Complete ownership of the code and data without relying on paid third-party services.

## 3. Key Features (Must-Have)
* **Profile Display:** Centered circular profile picture and a name/title.
* **Link List:** A vertical stack of buttons redirecting to external URLs.
* **Link Reordering:** `↑` and `↓` buttons in the settings to adjust the order of links dynamically.
* **Settings Modal:** An admin interface triggered by a subtle gear icon.
* **Theme Management:** Real-time customization of background, button, and text colors via native HTML5 color pickers.
* **Data Export:** A "Copy JSON Config" button to export settings into a `data.json` format for persistent storage on GitHub.

## 4. Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript.
* **Data Management:** `data.json` (Static file used as the source of truth).
* **Icons:** Lucide Icons (delivered via CDN).
* **Hosting:** GitHub Pages.

## 5. UI & Functional Specifications
### 1) Main View
* **Layout:** Mobile-first, centered vertical layout.
* **Elements:**
    * **Top:** Circular profile image (`border-radius: 50%`) + Name text.
    * **Middle:** A list of wide, rounded buttons.
    * **Bottom:** A gear icon in the bottom-right corner for settings access.

### 2) Settings Modal
* **Overlay:** A **semi-transparent black background** (`rgba(0,0,0,0.5)`) covering the main view when active.
* **Functional Sections:**
    * **Profile:** Input fields for `Name` and `Profile Image Path`.
    * **Theme:** Three color pickers for `Background`, `Button Color`, and `Text Color`.
    * **Links:** A list of items with `Name` and `URL` inputs, plus `Move Up`, `Move Down`, and `Delete` buttons.
    * **Actions:** `[+ Add New Link]` and `[Copy JSON Config]` buttons.

## 6. Design Guide
* **Style:** Soft Professional / Minimalist.
* **Geometry:** Rounded corners (`border-radius: 12px`) for all buttons and the modal.
* **Stroke:** Medium-weight borders (`2px`) for a solid and defined look.
* **Interactions (Hover):**
    * **Lift Effect:** `transform: translateY(-4px)` when hovering over link buttons.
    * **Enhanced Shadow:** Transition to a deeper, softer drop shadow on hover to indicate clickability.
* **Language:** **All UI text, labels, and content must be in English.**

## 7. Constraints
* **Persistence:** Changes made in the browser are temporary (stored in state/localStorage for preview). To save permanently, the user must copy the generated JSON and update the `data.json` file in their repository.
* **Assets:** Profile images should be stored in an `images/` folder within the project root or linked via URL.
* **Code Quality:** Use semantic HTML and clean, modular Vanilla JavaScript.