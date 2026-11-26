# 🎂 Cute Interactive Birthday Invitation Website 💖

A personalized digital birthday invitation website designed with pastel pink, lavender, cream, and soft purple colors. It feels like unwrapping a special birthday gift card with smooth animations, cheerful background music, an interactive cake with blow-out candles, live countdown timer, RSVP confirmation, interactive guestbook feedback form, and a host admin dashboard.

---

## ✨ Features Overview

1. **🎁 Welcome Screen & 3D Gift Opening**
   - Centered 3D layered gift box with ribbon bows and floating "For Someone Special" tag.
   - Ambient floating pastel hearts, glowing stars, and balloons in the background.
   - On clicking "Open Your Gift 🎁" or tapping the gift box:
     - Ribbon unties and the lid flies off with a bouncy 3D tilt.
     - Confetti explosion and light burst emanates from inside.
     - Gentle celesta / music box "Happy Birthday" melody begins playing.
     - Smooth transition reveals the birthday invitation card.

2. **🎂 Birthday Invitation Section**
   - Beautiful card with wax envelope seal and gradient border.
   - **Interactive Birthday Cake**:
     - 3-tier pastel cake with dripping frosting, colorful sprinkles, and 3 flickering candles.
     - Visitors can tap the candles to **blow them out and make a wish** (candle flames puff out, playing a gentle chime and popping confetti). Tap again to relight them!
   - Fully customizable details for:
     - Birthday Star Name
     - Date & Time
     - Venue & Address
     - Personalized Birthday Message & Signature
   - **📅 Add to Google Calendar** one-click button.

3. **⏳ Live Countdown Timer**
   - Live Days, Hours, Minutes, and Seconds counter updating every second.
   - Automatically calculates remaining time based on the event date/time.
   - When the countdown reaches zero, switches to **"It's Celebration Time! 🎉"** with celebratory confetti.

4. **❤️ RSVP Section**
   - Two interactive choices:
     - *"Yes! I'll Be There ❤️"* &rarr; Confetti shower, celebration fanfare chime, and cute badge: *"Yay! We're so excited to celebrate with you!"*
     - *"Sorry, Can't Make It 🥺"* &rarr; *"We'll miss you! Sending lots of love ❤️"*
   - Persists the guest's choice in `localStorage`.
   - Guests can easily click *"Change My Response"* if their plans change.

5. **💌 Interactive Feedback Form (Guestbook)**
   - Name input with validation.
   - **Interactive 1–5 Star Rating** with hover effects, rating descriptors, and ascending audio chimes.
   - Feedback message textarea (required).
   - Birthday wishes / special thoughts textarea (optional).
   - Validates all required fields before submission.
   - On submit: triggers celebration fanfare, confetti burst, clears form, and displays:
     > *"Thank you for your lovely feedback! Your words made our day special! ❤️"*
   - Stores all submissions in `localStorage`.

6. **🔒 Hidden Host Admin View**
   - Accessible via the discreet **"🔒 Admin View"** button in the footer or by opening with `#admin` in the URL (e.g. `index.html#admin`).
   - Protected by a customizable PIN (Default: `1234`).
   - Summary Statistics: Total feedback notes, Average Star Rating ⭐, and Current RSVP status.
   - Browse all visitor feedback entries with name, star rating, feedback, wishes, and timestamps.
   - Delete individual entries or clear all.
   - **Export to CSV** and **Export to JSON** buttons so the birthday host can download and keep all messages forever!
   - Ready for Supabase / backend database integration.

7. **🎵 Synthesized Music Box & Sound Effects**
   - Uses the **Web Audio API** to generate a sweet, cheerful "Happy Birthday" melody box and sound effects.
   - **100% Offline and Self-Contained**: No external `.mp3` files or audio CDNs that could break or fail to load.
   - Audio starts **only after user interaction** (opening the gift or clicking the music button).
   - Floating pill controller in the top right to pause, resume, and mute music.

8. **✨ Visual Effects & Responsiveness**
   - Custom 60fps HTML5 Canvas confetti engine with hearts, ribbons, stars, and circles.
   - Floating ambient background particles (💖, 🌸, ✨, 🎈, 🧁).
   - Fully responsive design optimized for mobile phones (from 320px up), tablets, and desktops.

---

## 🛠️ How to Customize

All event details can be changed in **`script.js`** inside the `CONFIG` object at the very top:

```javascript
const CONFIG = {
  // Birthday person's name
  personName: "Sophia",
  signatureName: "Sophia 💕",
  
  // Target birthday date & time for the countdown
  // Example format: "2026-12-18T18:00:00"
  targetDate: "2026-12-18T18:00:00",

  // Display strings on the card
  eventDateDisplay: "Saturday, Dec 18, 2026",
  eventTimeDisplay: "6:00 PM Onwards",
  venueName: "The Secret Blossom Garden Cafe",
  venueAddress: "124 Cherry Blossom Lane, Downtown",

  // Personal message
  personalMessage: "I'm turning another year bolder, brighter, and happier! The greatest gift I could ask for is having all my favorite people in one room sharing laughs, sweet treats, and creating warm memories together. Can't wait to see your radiant smile! 💖",

  // Admin PIN code
  adminPIN: "1234",

  // Google Calendar integration
  calendarTitle: "Sophia's Birthday Celebration! 🎂✨",
  calendarDescription: "Celebrating Sophia's birthday with cake, delicious food, music, and love!",
  calendarLocation: "The Secret Blossom Garden Cafe, 124 Cherry Blossom Lane, Downtown"
};
```

---

## 🚀 How to Run the Website

### Option 1: Double-click to open in any browser
Simply double-click `index.html` or drag and drop it into Google Chrome, Microsoft Edge, Firefox, or Safari.

### Option 2: Run a local HTTP server
Using Python:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

---

## 🗄️ Supabase / Backend Integration Note

In this initial release, all guest responses and RSVP statuses are safely stored in the visitor's browser `localStorage`.

To connect this to **Supabase** in the future:
1. Initialize the Supabase JS client in `index.html`:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
   ```
2. In `script.js`, replace the `localStorage.setItem(FEEDBACK_STORAGE_KEY, ...)` call with:
   ```javascript
   await supabase.from('guest_feedback').insert([{
     name: entry.name,
     rating: entry.rating,
     feedback: entry.feedback,
     wishes: entry.wishes,
     created_at: entry.timestamp
   }]);
   ```
The current data schema already mirrors this table structure exactly.
