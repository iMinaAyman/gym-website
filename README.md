# 🏋️ FIT NATION — Gym Website

A fully responsive gym website built with **HTML, CSS, and JavaScript**, featuring user authentication, session booking, trainer management, and online payment — powered by **Firebase**.

---

## 🌐 Live Pages

| Page | Description |
|---|---|
| `home.html` | Landing page with services, pricing, and reviews |
| `login.html` | User login |
| `sign-up.html` | New user registration |
| `signup-trainer.html` | Trainer registration |
| `trainer-login.html` | Trainer login portal |
| `trainer-dashboard.html` | Trainer dashboard |
| `booking.html` | Session booking with QR code |
| `calendar.html` | Booking calendar |
| `payment.html` | Payment page |
| `profile.html` | User profile |
| `account-proflie/profile.html` | Account settings |
| `forgot.html` | Forgot password |
| `thankyou.html` | Post-booking confirmation |

---

## ✨ Features

- 🔐 **Firebase Authentication** — Sign up, Login, Forgot password
- 👤 **User & Trainer Profiles** — Separate flows for members and trainers
- 📅 **Session Booking** — Book personal training, yoga, and gym sessions
- 📆 **Calendar View** — Browse and manage upcoming sessions
- 💳 **Payment Page** — Online payment integration
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🎨 **Smooth Animations** — AOS scroll animations throughout
- 🖼️ **Lightbox Gallery** — Image gallery with lightbox support

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling & responsive layout |
| JavaScript (Vanilla) | Interactivity & logic |
| Firebase | Authentication & database |
| AOS.js | Scroll animations |
| Boxicons | Icon library |
| Lightbox2 | Image gallery |

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/fit-nation.git
cd fit-nation
```

### 2. Open in browser

No build tools needed — just open `home.html` directly in your browser:

```bash
open home.html
```

Or use the **Live Server** extension in VS Code for the best experience.

### 3. Firebase Setup

The project uses Firebase for authentication. To connect your own Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable **Authentication** (Email/Password)
4. Replace the config in `firebase.js` with your own credentials:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

## 📁 Project Structure

```
fit-nation/
├── home.html                  # Main landing page
├── login.html                 # User login
├── sign-up.html               # User registration
├── signup-trainer.html        # Trainer registration
├── trainer-login.html         # Trainer login
├── trainer-dashboard.html     # Trainer dashboard
├── booking.html               # Session booking
├── calendar.html              # Calendar view
├── payment.html               # Payment page
├── profile.html               # User profile
├── forgot.html                # Password recovery
├── thankyou.html              # Confirmation page
├── style.css                  # Main stylesheet
├── account.css                # Account page styles
├── login.css                  # Login page styles
├── trainer-dashboard.css      # Trainer dashboard styles
├── script.js                  # Main scripts
├── a-script.js                # Auth scripts
├── calendar-script.js         # Calendar logic
├── firebase.js                # Firebase config
├── account-proflie/           # Account profile subpage
├── Images/                    # All image assets
└── varsity_2/                 # Custom fonts
```

---

## 📸 Screenshots

> Add screenshots of your home page, booking page, and dashboard here.

---

## 👥 Team

> Add your team members' names here.

---

## 📄 License

This project is for educational purposes.
