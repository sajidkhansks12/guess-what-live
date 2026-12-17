# Guess What!!! — Live Multiplayer 🎨

A live draw-and-guess game (like skribbl.io): host a room, send friends the
invite link, everyone joins from their own phone, one person draws live and
the others guess in chat. Includes a Bangla Mix word pack 🇧🇩.

This guide is written for deploying from an Android phone. No coding needed.

---

## What you need

1. A free **GitHub** account — github.com
2. A free **Render** account — render.com (sign up with GitHub, it's easiest)
3. The game files (this folder / the `guess-what-live.zip`)

---

## Step 1 — Put the files on GitHub

1. Unzip `guess-what-live.zip` on your phone (Files app → tap the zip → Extract).
2. Open **github.com** in your browser and sign in.
3. Tap **+** (top right) → **New repository**.
4. Repository name: `guess-what-live`. Keep it **Public**. Tap **Create repository**.
5. On the new repo page, tap **uploading an existing file** (or **Add file → Upload files**).
6. Select **all** the unzipped files and folders:
   `server.js`, `package.json`, `render.yaml`, `README.md`, `test.js`, and the `public` folder.
   - ⚠️ Make sure `public/index.html` stays inside the `public` folder.
     If your phone's file picker flattens folders, upload the `public` folder separately
     using **Add file → Upload files** and choosing the folder.
7. Tap **Commit changes**. Wait until you see the files listed in the repo.

## Step 2 — Deploy on Render (one click with Blueprint)

1. Open **dashboard.render.com** and sign in.
2. Tap **+ New** (top right) → **Blueprint**.
3. Connect your GitHub account if asked, then select the **guess-what-live** repository.
4. Render reads `render.yaml` automatically. Tap **Apply / Deploy Blueprint**.
5. Wait a few minutes while it builds. When the status says **Live**, tap the
   link at the top — it looks like `https://guess-what-live.onrender.com`.

> **No Blueprint option?** Use **+ New → Web Service** instead:
> connect the same repo, then set:
> - Runtime: **Node**
> - Build command: `npm install`
> - Start command: `npm start`
> - Instance type: **Free**
> Then tap **Create Web Service**.

## Step 3 — Play with friends 🎉

1. Open your `onrender.com` link.
2. Enter your name, pick a colour, choose rounds/time/words (try **Bangla Mix**!).
3. Tap **Host a game**, then **📋 Copy invite + link**.
4. Paste the invite into WhatsApp/Messenger. Friends tap the link, enter their
   name, and tap **Join game** — you'll see them appear in the player list live.
5. Tap **▶ Start game**. Take turns drawing; guessers type in the chat.
   Faster guesses = more points. 🏆

## Good to know (free hosting)

- ⏳ **First load can take ~1 minute.** Render's free server sleeps after
  15 minutes with nobody playing. The first person to open the link wakes it
  up — just wait, don't keep refreshing. Once awake, it's fast.
- Rooms live in server memory. If the server restarts, open rooms disappear —
  just host a new one.
- Up to 12 players per room. The host should keep the game open while playing.
- If a friend disconnects, reopening the same link rejoins them with their score.

## Updating the game later

Edit files in your GitHub repo (or upload new versions). Render redeploys
automatically on every commit.

---

## Run it locally (for developers)

```bash
npm install
npm start          # http://localhost:3000
```

Test with two scripted players (server must be running on port 3100):

```bash
PORT=3100 npm start &
npm test
```

## How it works

- `server.js` — Express + Socket.IO. Rooms, turn rotation, word choices,
  masked-word hints, guess checking, scoring, timers, disconnect handling.
- `public/index.html` — the whole frontend (mobile-first canvas, tools below
  the canvas, colour palette below the tools).
- `render.yaml` — Render Blueprint: free Node web service with health check.
