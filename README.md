# Sagar Kumar – Developer Portfolio Website

A premium, modern, visually outstanding personal developer portfolio website for **Sagar Kumar** (Flutter & Mobile Application Developer).

Built with **HTML5, CSS3, and Vanilla JavaScript**, featuring a dark glassmorphic design theme, animated particle background, responsive layout, interactive category filterings, and dedicated project screenshot & video gallery modals.

---

## 📁 Project Folder Structure

```text
MyPortfolio/
│
├── index.html                  # Main HTML5 single-page application
├── README.md                   # Setup and usage guide
│
├── css/
│   ├── style.css               # Core theme styling, glassmorphic panels, modals
│   ├── animations.css          # Keyframes, floating elements, scroll reveal
│   └── responsive.css          # Mobile breakpoint rules & drawer navigation
│
├── js/
│   ├── projects.js             # Centralized project configuration & data
│   ├── gallery.js              # Screenshot lightbox & video player controller
│   ├── animations.js           # Particle canvas & scroll reveal observer
│   └── main.js                 # App initialization, filter tabs, modal logic
│
└── assets/
    ├── images/
    │   ├── profile/            # Profile images
    │   ├── projects/           # Custom project thumbnail graphics
    │   └── thumbnails/         # Image thumbnails
    │
    └── projects/               # Dedicated asset folders for each project
        ├── Altipace/
        │   ├── screenshots/    # Place Altipace screenshot PNGs/JPGs here
        │   └── videos/         # Place Altipace video MP4s here
        ├── Digital-Saathi/
        │   ├── screenshots/
        │   └── videos/
        ├── Amalz-Hotel/
        │   ├── screenshots/
        │   └── videos/
        ├── Metapos-KDS/
        │   ├── screenshots/
        │   └── videos/
        ├── Pebble-Go/
        │   ├── screenshots/
        │   └── videos/
        ├── Pebble-Qore/
        │   ├── screenshots/
        │   └── videos/
        ├── Metapos/
        │   ├── screenshots/
        │   └── videos/
        ├── Metapos-CDS/
        │   ├── screenshots/
        │   └── videos/
        ├── NFC-Ring/
        │   ├── screenshots/
        │   └── videos/
        ├── Smart-Bracelet/
        │   ├── screenshots/
        │   └── videos/
        ├── Food-Delivery/
        │   ├── screenshots/
        │   └── videos/
        └── Flexibiz-CRM/
            ├── screenshots/
            └── videos/
```

---

## 🚀 How to Run Locally

Because this project is built using pure **HTML5, CSS3, and Vanilla JavaScript**, no build steps, Node packages, or npm install commands are required!

### Option 1: Direct File Open
1. Open the project folder on your computer.
2. Double-click `index.html` to open it directly in Google Chrome, Safari, Firefox, or Edge.

### Option 2: Live Server (Recommended)
1. Open the project directory in **Android Studio**, **VS Code**, or any IDE.
2. If using VS Code, right-click `index.html` and click **Open with Live Server**.
3. Or use Python's built-in HTTP server:
   ```bash
   python3 -m http.server 8000
   ```
4. Visit `http://localhost:8000` in your web browser.

---

## 📸 How to Add Project Screenshots

1. Copy your application screenshot images (`.png` or `.jpg`) into the project's folder:
   - Example for Altipace: `assets/projects/Altipace/screenshots/screen_01.png`
2. Open `js/projects.js` in a text editor.
3. Locate the project entry in `PROJECTS_DATA` (e.g. `id: "altipace"`).
4. Add the relative path to the `screenshots` array:
   ```javascript
   {
     id: "altipace",
     name: "Altipace App",
     // ...
     screenshots: [
       "assets/projects/Altipace/screenshots/screen_01.png",
       "assets/projects/Altipace/screenshots/screen_02.png",
       "assets/projects/Altipace/screenshots/screen_03.png"
     ],
     // ...
   }
   ```
5. Save the file and refresh your browser. The project modal will automatically display the screenshots in a responsive grid frame, enabling full-screen lightbox navigation!

> **Note:** If the `screenshots` array is empty `[]`, the website automatically displays a clean empty state: *"Application screenshots coming soon."*

---

## 🎥 How to Add Demo Videos

1. Copy your application video file (`.mp4`) into the project's video folder:
   - Example for Digital Saathi: `assets/projects/Digital-Saathi/videos/demo.mp4`
2. Open `js/projects.js`.
3. Locate the project entry in `PROJECTS_DATA` (e.g. `id: "digital-saathi"`).
4. Add the video configuration object to the `videos` array:
   ```javascript
   {
     id: "digital-saathi",
     name: "Digital Saathi",
     // ...
     videos: [
       {
         title: "App Walkthrough & Notification Demo",
         src: "assets/projects/Digital-Saathi/videos/demo.mp4"
       }
     ],
     // ...
   }
   ```
5. Save the file and refresh your browser.

> **Note:** If the `videos` array is empty `[]`, the website automatically displays a clean empty state: *"Demo video coming soon."*

---

## 🔗 How to Add Store & Source Code URLs

To display active buttons for **Google Play**, **App Store**, or **Source Code**:

1. Open `js/projects.js`.
2. Find the project object.
3. Replace the empty quotes `""` with your live URLs:
   ```javascript
   {
     id: "altipace",
     name: "Altipace App",
     // ...
     playStoreUrl: "https://play.google.com/store/apps/details?id=com.altipace.app",
     appStoreUrl: "https://apps.apple.com/app/altipace/id123456789",
     githubUrl: "https://github.com/sagarkumar/altipace-app"
   }
   ```
4. If a URL is left empty (`""`), the button is automatically hidden from the UI so no broken or placeholder links are ever displayed!

---

## 🛠️ Modifying Profile Info, Stats, & Experience

- **Contact Phone & Email**: Update `tel:+917295992604` or `sagarkumartn729599@gmail.com` in `index.html`.
- **LinkedIn & GitHub**: Update `href` attributes in `index.html`.
- **Statistics**: Edit the `data-target` values in the `.stat-number` elements in `index.html` (e.g. `data-target="2.5"`).
- **Experience Timeline**: Edit the `.timeline-item` blocks in `index.html`.

---

## ⚡ Tech Stack & Performance Highlights

- **Languages**: HTML5, CSS3, Vanilla JavaScript (ES6+).
- **Libraries**: Lucide Icons CDN, Google Fonts (Plus Jakarta Sans & JetBrains Mono).
- **Animations**: Canvas particle background, CSS grid glassmorphism, IntersectionObserver for smooth scroll reveals.
- **Accessibility**: Full keyboard support for Lightbox (Arrow Left / Right, Escape to close), screen-reader friendly semantic markup.
