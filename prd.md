[PRD] MyMiniLink: Minimalist Multi-Link Profile Page
1. Project Overview
Project Name: MyMiniLink

Description: A clean and professional multi-link profile page to share all your important links in one place.

Type: Static Web Application (Optimized for GitHub Pages)

Difficulty: Beginner (HTML/CSS/JS)

2. User Scenario
Target: Users who need a "Link-in-bio" solution for social media (Instagram, X, etc.).

Goal: To provide a single, aesthetically pleasing entry point for various social profiles and portfolios.

Value: Complete ownership of the code and data without relying on paid third-party services.

3. Key Features (Must-Have)
Profile Display: Centered profile picture and a title/name.

Link List: A vertical stack of buttons redirecting to external URLs.

Link Reordering: ↑ and ↓ buttons in the settings to adjust the order of links.

Settings Modal: An admin interface triggered by a gear icon.

Theme Management: Real-time customization of background, button, and text colors via a native color picker.

Data Export: A button to copy the current configuration as a data.json string for persistent storage on GitHub.

4. Tech Stack
Frontend: HTML5, CSS3, Vanilla JavaScript.

Data Management: data.json (Static file).

Icons: Lucide Icons (via CDN).

Hosting: GitHub Pages.

5. UI & Functional Specifications
1) Main View
Layout: Mobile-first, centered vertical layout.

Elements: * Top: Circular profile image + Text title.

Middle: List of wide, rounded buttons.

Bottom: A subtle gear icon in the corner for settings.

2) Settings Modal
Overlay: A semi-transparent black background covering the main view.

Functional Sections:

Profile: Input fields for Name and Profile Image path.

Theme: Color pickers for Background, Button Color, and Text Color.

Links: A list of items with [Name] [URL] inputs + [Up/Down] [Delete] buttons.

Actions: [+ Add New Link] and [Copy JSON Config] buttons.

6. Design Guide
Style: Soft Professional / Minimalist.

Geometry: Rounded corners (border-radius: 12px) for all buttons and modals.

Stroke: Medium-weight borders (2px) for a solid, defined look.

Interactions (Hover): * Smooth lift effect: transform: translateY(-4px).

Enhanced shadow: Deeper, softer drop shadow on hover.

Language: All UI text and labels must be in English.

7. Constraints
Persistence: Changes in the browser are temporary. Users must copy the generated JSON and update the data.json file in their repository to save changes permanently.

Assets: Profile images should be stored in an images/ folder within the project root.
