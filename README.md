# ✅ TodoApp — React Native · Expo · Firebase

A full-stack mobile to-do list app built for iOS and Android. Features real-time cloud sync, per-user data isolation, and persistent authentication — all in a clean, dark-themed UI.

---

## 📱 About

This project was built as part of my personal portfolio to demonstrate end-to-end mobile development with React Native. It covers the full stack of a production-ready app: authentication, a cloud database, real-time data sync, and a polished UI with a utility-first styling approach.

**Key highlights:**

- Users can sign up, log in, and stay logged in across sessions
- Tasks are private — each user only sees their own todos
- Changes sync instantly to the cloud with no refresh needed
- Clean dark UI with filter tabs, empty states, and inline error handling

---

## 🛠 Tech Stack

| Layer       | Technology                                                                        |
| ----------- | --------------------------------------------------------------------------------- |
| Framework   | [Expo](https://expo.dev) ~52 + [Expo Router](https://expo.github.io/router) v4    |
| Styling     | [NativeWind](https://nativewind.dev) v4 (Tailwind CSS for React Native)           |
| Database    | [Cloud Firestore](https://firebase.google.com/docs/firestore)                     |
| Auth        | [Firebase Authentication](https://firebase.google.com/docs/auth) (Email/Password) |
| Persistence | AsyncStorage via `getReactNativePersistence`                                      |
| Language    | TypeScript                                                                        |

---

## ✨ Features

- 🔐 **Authentication** — Sign up, sign in, sign out with Firebase Auth
- ☁️ **Real-time sync** — Firestore `onSnapshot` listener keeps todos live
- 🔒 **Per-user data** — Todos are scoped by `uid`, enforced by Firestore rules
- ➕ **Add tasks** — Type and press Enter or tap the `+` button
- ✅ **Complete tasks** — Tap the circle to toggle done/undone
- 🗑 **Delete tasks** — Remove any task with one tap
- 🔍 **Filter tabs** — View All, Active, or Done tasks
- 💾 **Persistent sessions** — Auth state survives app restarts via AsyncStorage

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- A [Firebase project](https://console.firebase.google.com) with Firestore and Email/Password Auth enabled

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/todo-app.git
cd todo-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Fill in your Firebase config values in .env

# 4. Start the dev server
npx expo start --dev-client
```

### Environment Variables

Create a `.env` file in the project root (see `.env.example`):

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
```

---

## 🗂 Project Structure

```
todo-app/
├── app/
│   ├── (auth)/
│   │   ├── _layout.tsx       # Auth route group layout
│   │   ├── login.tsx         # Login screen
│   │   └── signup.tsx        # Sign up screen
│   ├── _layout.tsx           # Root layout + auth redirect logic
│   └── index.tsx             # Main todo screen
├── components/
│   ├── TodoItem.tsx          # Single todo row component
│   └── AddTodoInput.tsx      # Input + add button
├── context/
│   └── AuthContext.tsx       # Global auth state via React Context
├── hooks/
│   └── useTodos.ts           # CRUD + real-time Firestore hook
├── lib/
│   ├── firebase.ts           # Firebase app + auth + db initialization
│   ├── auth.ts               # Auth service (signIn, signUp, logOut)
│   └── todos.ts              # Firestore service (subscribe, add, toggle, delete)
└── .env.example              # Environment variable template
```

---

## 🔒 Firestore Security Rules

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /todos/{todoId} {
      allow read, write: if request.auth != null
                         && request.auth.uid == resource.data.uid;
    }
  }
}
```

---

## 📄 License

MIT — feel free to use this project as a reference or starting point.
