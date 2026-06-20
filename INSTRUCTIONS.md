# "For Dad" — Complete Beginner's Guide

This guide assumes you have never written code, never used GitHub, and never hosted a website before. Every step is spelled out. Just follow along in order and you'll have a working, installable app to show your dad.

---

## Part 1 — Understanding What You Have

You were given a folder called **`fathers-day-tribute`**. Inside it:

```
fathers-day-tribute/
├── index.html              ← the page itself
├── style.css                ← all the colors, fonts, animations
├── script.js                 ← all the content (photos, quotes, messages) + behavior
├── manifest.json             ← tells phones "this can be installed as an app"
├── service-worker.js         ← makes the app work offline
├── assets/
│   ├── images/                ← all your photos go here
│   ├── videos/                ← your video tribute files go here
│   ├── audio/                  ← optional background music
│   └── icons/                   ← the app icon shown on the home screen
└── INSTRUCTIONS.md          ← this file
```

You will only ever need to touch **three things**: the files inside `assets/images` and `assets/videos`, and one section near the top of `script.js`. You never need to touch `index.html`, `style.css`, or anything below the line in `script.js` that says `DO NOT EDIT BELOW THIS LINE`.

---

## Part 2 — Setting Up Your Project Folder

1. Find the `fathers-day-tribute` folder you downloaded (it likely arrived as a `.zip` file).
2. **Unzip it**:
   - **Windows**: right-click the zip file → "Extract All" → choose your Desktop → Extract.
   - **Mac**: double-click the zip file; it unzips automatically next to itself.
3. Move the unzipped `fathers-day-tribute` folder somewhere easy to find, like your Desktop.
4. Open the folder and confirm you see the files listed in Part 1. If you do, you're ready.

---

## Part 3 — Replacing the Photos

Every photo in this project is currently a placeholder (a navy/cyan graphic that says "Add Your Photo"). Here's how to swap them for real ones.

1. Open the `assets/images` folder.
2. You'll see files like `childhood-1.jpg`, `adventures-3.jpg`, `hero.jpg`, `power-protector.jpg`, etc.
3. Pick a real photo you want to use. **Rename your photo to exactly match the placeholder file name** (e.g. rename your favorite father-son photo to `hero.jpg`).
   - On Windows: right-click your photo → Rename.
   - On Mac: click once on the file name (not double click) → wait a second → it becomes editable.
4. **Important:** the new file must keep the **same extension** (`.jpg`). If your photo is a `.png` or `.heic` (common on iPhones), you have two choices:
   - Easiest: open the photo in Microsoft Photos / Mac Preview and use "Export" or "Save As" to save it as a `.jpg` first, then rename it.
   - Or: change the file name reference in `script.js` to match your file's real extension (see Part 5 below for how CONFIG works).
5. Drag your renamed photo into the `assets/images` folder, replacing the placeholder when your computer asks "Do you want to replace this file?" → Yes.
6. Repeat for as many photos as you'd like to replace. You don't have to replace all 43 — any you skip will simply keep showing the placeholder graphic, and the site will still work perfectly.

**Tip:** Photos roughly shaped like a tall rectangle (portrait) work best for the memory cards. The hero photo (`hero.jpg`) works best as a wide landscape photo.

---

## Part 4 — Replacing the Quotes, Messages, Letters, and Timeline Text

All of the *text* content (quotes, captions, letters, timeline dates) lives in one place: near the top of `script.js`, inside something called the `CONFIG` section.

1. Open the `fathers-day-tribute` folder.
2. Right-click `script.js` → **Open With** → choose **Notepad** (Windows) or **TextEdit** (Mac), or any plain text editor. (If you have Notepad++, VS Code, or Sublime Text, those work great too — but plain Notepad/TextEdit is perfectly fine.)
3. Scroll down. You'll see clearly labeled sections like:
   - `heroTitle` / `heroTagline` — the big text on the homepage
   - `rows` — the five rows of memory cards, each with a `title` and `message`
   - `quotes` — the flip-card quotes in the Quote Vault
   - `letters` — the secret letters (each has a `title` and `body`)
   - `powers` — the five "superpower" cards and their messages
   - `timeline` — the milestone dates and descriptions
   - `videos` — the video tribute titles
   - `counters` — the gratitude counter numbers and labels

4. To edit any text, find it between quotation marks `" "` and simply type your new text in its place — **keep the quotation marks exactly where they are.**

   For example, you'll see something like:
   ```js
   { title: "First Steps", message: "You held my hands and never let go until I could stand on my own." }
   ```
   You could change it to:
   ```js
   { title: "Learning to Ride a Bike", message: "You ran beside me for two miles until I finally got it." }
   ```
5. **Golden rule:** only change the text *inside* the quotation marks. Don't delete commas `,`, curly braces `{ }`, or colons `:` — those are the punctuation that makes the code work. If something breaks, you can always re-download the original file and start that section over.
6. Save the file when you're done (Ctrl+S on Windows, Cmd+S on Mac). Make sure it saves as plain text, not `.rtf` or `.docx` — Notepad and TextEdit's "Plain Text" mode do this correctly by default for `.js` files.

---

## Part 5 — Replacing the Videos

1. Open the `assets/videos` folder. You'll see a `README.txt` explaining the same thing below.
2. Add your video files and name them exactly `tribute-1.mp4` and `tribute-2.mp4`.
3. If your video isn't already an `.mp4` file (e.g. it's a `.mov` from an iPhone), you'll need to convert it first. Free, simple options:
   - **CloudConvert** (cloudconvert.com) — upload your video, choose "Convert to MP4", download the result.
   - **VLC Media Player** (free, already installed on many computers) → Media → Convert/Save.
4. If you don't add any videos, the Video Tribute section will politely show a "video not found" message instead of breaking — so this step is optional.
5. Want more than 2 videos? Open `script.js`, find the `videos:` section in CONFIG, and copy one line, changing the title and file name, e.g.:
   ```js
   { title: "Birthday Surprise", poster: "assets/images/video-poster.jpg", src: "assets/videos/tribute-3.mp4" },
   ```

---

## Part 6 — Adding Background Music (Optional)

1. Open `assets/audio`.
2. Add a music file and name it exactly `theme.mp3`.
3. Make sure you have the rights to use the song (a royalty-free or purchased track is safest). If you skip this step, the music button simply does nothing — nothing will break.

---

## Part 7 — Testing the Website on Your Computer

The simplest test: **double-click `index.html`**. It will open in your default web browser (Chrome, Edge, Safari, Firefox) and the whole site will work, except:
- The "install as an app" feature won't be offered (this requires the site to be hosted online — see Part 9).
- Offline support won't activate yet, for the same reason.

Everything else — animations, photos, modals, the timeline, the finale — works exactly the same when opened this way. This is the best way to preview your edits quickly: make a change, save the file, refresh the browser tab.

---

## Part 8 — Testing on Your Phone (Same Wi-Fi Network)

You can preview the site on your phone before publishing it anywhere, as long as your phone and computer are on the same Wi-Fi network.

1. On your computer, you need a tiny "local server." The easiest free way:
   - Install the free **Visual Studio Code** app (code.visualstudio.com) if you don't have it.
   - Open the `fathers-day-tribute` folder inside VS Code (File → Open Folder).
   - Install the **"Live Server"** extension (click the puzzle-piece icon on the left sidebar, search "Live Server", click Install).
   - Right-click `index.html` inside VS Code → **"Open with Live Server."**
2. This opens the site in your computer's browser at an address like `http://127.0.0.1:5500`. Look in that browser's address bar.
3. On your phone, you need your computer's **local IP address** instead of `127.0.0.1`:
   - **Windows**: open Command Prompt, type `ipconfig`, press Enter, look for "IPv4 Address" (something like `192.168.1.42`).
   - **Mac**: open System Settings → Wi-Fi → click the "i" or "Details" next to your connected network → look for the IP address.
4. On your phone's browser, type: `http://[your computer's IP address]:5500` (e.g. `http://192.168.1.42:5500`). The site will load on your phone.

This step is optional — if it feels too technical, skip straight to Part 9, since GitHub Pages hosting (next) makes the phone preview automatic and far simpler anyway.

---

## Part 9 — Hosting the Website for Free with GitHub Pages

This step puts your website on the actual internet for free, with a real link you can send to your dad, and it's required for the "install as an app" feature to work.

### 9.1 Create a GitHub account
1. Go to **github.com**.
2. Click **Sign up**, enter an email, password, and username, and follow the prompts. Verify your email if asked.

### 9.2 Create a new repository (a project folder on GitHub)
1. Once logged in, click the **+** icon top-right → **New repository**.
2. Name it something simple, like `fathers-day` (no spaces).
3. Make sure **Public** is selected.
4. Do **not** check "Add a README" — leave everything else default.
5. Click **Create repository**.

### 9.3 Upload your files
1. On the new repository page, click **"uploading an existing file"** (a blue link in the middle of the page).
2. Open your `fathers-day-tribute` folder on your computer, select **all the files and folders inside it** (not the outer folder itself — go inside it first, then select everything: `index.html`, `style.css`, `script.js`, `manifest.json`, `service-worker.js`, and the `assets` folder).
3. Drag all of that into the GitHub upload box (or click "choose your files" and select them).
4. Wait for the upload bar to finish (this can take a minute if you added large photos/videos).
5. Scroll down, click the green **"Commit changes"** button.

### 9.4 Turn on GitHub Pages
1. In your repository, click the **Settings** tab (top menu).
2. In the left sidebar, click **Pages**.
3. Under "Build and deployment" → "Branch", choose **main** and leave the folder as **/ (root)**. Click **Save**.
4. Wait about 1–2 minutes. Refresh the page. You'll see a message like:
   > "Your site is live at `https://yourusername.github.io/fathers-day/`"
5. That link is your real, working website. Click it to test, or send it directly to your dad.

**Note:** every time you want to update content later (new photo, new quote), repeat step 9.3 by going to the repository, clicking "Add file" → "Upload files", and re-uploading the changed file(s) — GitHub will ask if you want to replace the existing one, click yes, then commit again. Changes usually appear within a minute.

---

## Part 10 — Installing It as an App on Android

1. On your Android phone, open **Chrome**.
2. Go to your GitHub Pages link (e.g. `https://yourusername.github.io/fathers-day/`).
3. Tap the **three-dot menu** (top right).
4. Tap **"Add to Home screen"** (sometimes shown as **"Install app"**).
5. Confirm by tapping **Add** / **Install**.
6. A new icon (the star icon you saw in the loader) appears on the home screen. Tapping it opens the site full-screen, like a real app — no browser address bar, no tabs.

---

## Part 11 — Installing It as an App on iPhone

iPhone uses Safari for this (Chrome on iPhone cannot install web apps — it must be Safari):

1. Open **Safari** (not Chrome) on the iPhone.
2. Go to your GitHub Pages link.
3. Tap the **Share icon** (the square with an arrow pointing up, at the bottom of the screen).
4. Scroll down the share menu and tap **"Add to Home Screen."**
5. Tap **Add** (top right).
6. The app icon appears on the home screen. Tapping it launches the tribute full-screen, just like a real app, with no Safari address bar.

---

## Part 12 — Troubleshooting

**"My photo doesn't show up, it's still the placeholder."**
Double check the file name matches *exactly*, including the extension (`hero.jpg`, not `Hero.JPG` or `hero.jpeg`). File names are case-sensitive on GitHub.

**"I edited script.js and now the whole site is blank/broken."**
You likely deleted a comma, quote mark, or curly brace by accident. Re-download the original `script.js` from your saved zip file and redo your text edits more carefully, double-checking that every line still ends the same way it started (matching quotation marks and commas).

**"The install option isn't showing up on my phone."**
This only works once the site is hosted on GitHub Pages (Part 9) — it will never appear when opening `index.html` directly from your computer's files.

**"My video won't play."**
Confirm it's named exactly `tribute-1.mp4` (or `tribute-2.mp4`) and is a genuine `.mp4` file, and that you re-uploaded it to GitHub after converting it.

**"I want to start over."**
Just unzip your original downloaded folder again into a fresh location — your edits only ever live inside `script.js` and the `assets` folder, so nothing else is ever at risk.

---

## You're Done

That's everything — from a folder on your Desktop to a real, installable app your dad can open with one tap on his home screen. Take your time with Part 4 especially; that's where the words become genuinely yours.

Happy Father's Day. 🌟
