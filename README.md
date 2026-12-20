# TWO SOUL (PWA)
Private chat + calls for exactly two people. Free. No accounts, no Firebase, no paid APIs.

## Host free (GitHub Pages)
1. Create a GitHub repo, upload ALL files in this folder to the `main` branch.
2. Settings > Pages > Source: "Deploy from a branch" > main / root > Save.
3. After ~1 min your link is https://<username>.github.io/<repo>/
4. Open it on both phones in Chrome > menu > "Add to Home screen".

## Pairing
Person A: create a chat and tap "Share link" (or show the QR). Person B just taps the link and enters name + PIN.
Keep the code secret; anyone with it could take the partner's seat while that phone is offline.

## How it works / limits
- Chat, files and calls travel device-to-device over WebRTC (encrypted by DTLS). The free PeerJS cloud server only helps the two phones find each other.
- Messages live on each phone (localStorage / IndexedDB). Clearing browser data or losing the phone loses chats: use Menu > Encrypted backup (text chats only).
- Both phones must be online at the same time for delivery. Unsent messages wait and send when the partner returns.
- Notifications only while the app is open or recently in background (no push service = free).
- Some mobile networks block direct WebRTC; a TURN server would be needed (add to iceServers in index.html).

## Security features
- PIN lock; chat text and media are encrypted on the phone (AES-256-GCM, key from PIN). Forgot PIN = data is unrecoverable (use backup).
- Auto-lock after 30s in background; screen blurs in app switcher; notifications show no message text.
- Each phone has an identity key. Partner is pinned on first contact; a changed identity blocks the chat until you verify the safety number.
- Disappearing messages (1 min / 1 hour / 1 day / 1 week), synced on both phones.
- Panic wipe deletes everything on the device.
Cannot be prevented by any web app: screenshots or a photo of the screen by your partner.

## Multiple chats
Home screen lists all your chats. Tap ➕ to create a new connection (new code) or join someone else's code.
Each chat has its own code, its own safety number and its own disappearing-message setting. One voice/video call at a time.

## Decoy calculator + offline
The app opens as a working calculator. Shake the phone 3 times (or long-press the number display for 1.5 s) to open your chats.
Menu > "Hide app" returns to the calculator; the app also hides itself after 8 s in the background.
All files (including PeerJS and QR libs) are cached: the app opens offline. Sending/receiving needs internet; messages typed offline wait and send when you are back online.

## No internet? Same Wi-Fi / hotspot mode
Menu > "Connect without internet": phone A shows a QR, phone B scans it (+ allow microphone once so phones can see each other's local address), B shows a reply QR, A scans it. Works on the same Wi-Fi or one phone's hotspot, mobile data can be off. Chat and files work; calls need internet. Repeat the scan whenever the connection drops.
