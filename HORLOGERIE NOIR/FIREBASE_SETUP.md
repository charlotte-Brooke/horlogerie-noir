# 🔥 Firebase Database Setup — Complete Guide
## Horlogerie Noir · Real-Time Orders Database

When Firebase is connected, every order placed on your site is saved to a cloud database that you can view from **any device, anywhere in the world** — not just the browser where the customer ordered.

---

## What You Get With Firebase

| Without Firebase | With Firebase |
|---|---|
| Orders only visible in the customer's browser | Orders saved to cloud — visible on any device |
| Orders lost if customer clears browser | Orders stored permanently |
| Admin only works on one browser | Admin works from your phone, tablet, anywhere |
| No real-time updates | New orders appear instantly without refreshing |

---

## STEP 1 — Create a Firebase Project (Free)

1. Go to **https://console.firebase.google.com**
2. Sign in with your Google account (or create one)
3. Click **"Add project"**
4. Enter a project name: `horlogerie-noir` (or anything you want)
5. Disable Google Analytics (not needed) → click **Create project**
6. Wait about 30 seconds for it to set up, then click **Continue**

---

## STEP 2 — Create a Firestore Database

Firestore is the database that stores your orders.

1. In the left sidebar, click **"Build"** → **"Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll secure it in Step 5)
4. Choose your server location — pick the one closest to your customers
   - US customers → `us-east1` or `us-central1`
   - Europe → `europe-west1`
   - Any → `nam5 (United States)` is safe default
5. Click **Enable**

Your database is now live. It will be empty — that's expected.

---

## STEP 3 — Get Your Firebase Config Keys

1. In the Firebase Console, click the **gear icon ⚙** next to "Project Overview" (top left)
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon `</>`** (add a web app)
5. Enter app nickname: `horlogerie-noir-web`
6. Do NOT check "Firebase Hosting" for now
7. Click **"Register app"**
8. You'll see a code block like this — **copy all of it**:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "horlogerie-noir.firebaseapp.com",
  projectId: "horlogerie-noir",
  storageBucket: "horlogerie-noir.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

**Save this somewhere safe — you'll need it in Step 4.**

---

## STEP 4 — Update Your app.js

Open your `app.js` file and make the following changes:

### 4a. Add Firebase SDK at the top of index.html

Open `index.html` and add these two lines **just before** `<script src="watches.js"></script>`:

```html
<script type="module" src="https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"></script>
<script type="module" src="https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"></script>
```

### 4b. Replace the top of app.js

Find the very beginning of `app.js` and **replace the first few lines** with this block. Paste in your actual config keys from Step 3:

```javascript
// ===== FIREBASE SETUP =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, orderBy, query, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "PASTE_YOUR_KEY_HERE",
  authDomain: "PASTE_YOUR_DOMAIN_HERE",
  projectId: "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket: "PASTE_YOUR_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_SENDER_ID_HERE",
  appId: "PASTE_YOUR_APP_ID_HERE"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ===== ADMIN CREDENTIALS =====
const ADMIN_CREDS = { user: 'admin', pass: 'HN-Admin-2024!' };
```

### 4c. Replace the processPayment save section

Find this line in `app.js`:
```javascript
orders.unshift(order);
localStorage.setItem('hn_orders_v3', JSON.stringify(orders));
```

Replace it with:
```javascript
// Save to Firebase Firestore
try {
  await addDoc(collection(db, "orders"), order);
  console.log("Order saved to Firebase:", order.id);
} catch (err) {
  console.error("Firebase save error:", err);
  // Fallback: save to localStorage anyway
  orders.unshift(order);
  localStorage.setItem('hn_orders_v3', JSON.stringify(orders));
}
```

Also change the `processPayment` function declaration from:
```javascript
function processPayment() {
```
To:
```javascript
async function processPayment() {
```

### 4d. Replace renderAdminTable to load from Firebase

Find `function renderAdminTable()` and replace the whole function with:

```javascript
async function renderAdminTable() {
  const tbody = document.getElementById('adminBody');
  if (!tbody) return;
  tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:var(--muted);padding:32px">Loading orders...</td></tr>';

  try {
    const q = query(collection(db, "orders"), orderBy("datetime", "desc"));
    
    // Real-time listener — table updates instantly when new order comes in
    onSnapshot(q, (snapshot) => {
      orders = snapshot.docs.map(doc => ({ ...doc.data(), _firebaseId: doc.id }));
      
      if (!orders.length) {
        tbody.innerHTML = '<tr class="no-data"><td colspan="9">No orders yet. New orders appear here in real time.</td></tr>';
        updateAdminStats();
        return;
      }
      tbody.innerHTML = orders.map(o => `
        <tr>
          <td style="color:var(--gold);font-weight:700;font-size:10px">${o.id}</td>
          <td>${o.datetime}</td>
          <td>${o.buyer}</td>
          <td style="color:var(--muted)">${o.email}</td>
          <td>${o.items.map(i => i.brand + ' ' + i.model).join(', ')}</td>
          <td>${o.items.map(i => i.brand).filter((v,i,a) => a.indexOf(v)===i).join(', ')}</td>
          <td style="color:var(--gold);font-weight:700">$${o.total.toLocaleString()}</td>
          <td>${o.method}</td>
          <td><span class="tag ${o.status.toLowerCase()}">${o.status}</span></td>
        </tr>
      `).join('');
      updateAdminStats();
    });
  } catch (err) {
    console.error("Firebase load error:", err);
    tbody.innerHTML = '<tr class="no-data"><td colspan="9">Error loading orders. Check Firebase connection.</td></tr>';
  }
}
```

---

## STEP 5 — Secure Your Database (Important!)

By default, Firestore is in "test mode" which allows anyone to read/write. You need to lock this down.

1. In Firebase Console → **Firestore Database** → **Rules** tab
2. Replace all the rules with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Only allow creating new orders (customers can write, not read others')
    match /orders/{orderId} {
      allow create: if true;      // Anyone can place an order
      allow read, update, delete: if false;  // Only admin reads (via Firebase Console)
    }
  }
}
```

3. Click **Publish**

This means:
- ✅ Customers can submit orders (write only)
- ✅ You can read everything from the Firebase Console
- ❌ Customers cannot read other people's orders

**For a full admin dashboard reading orders, you would add Firebase Authentication (free) to verify your admin login — see Step 6.**

---

## STEP 6 — (Optional) Firebase Authentication for Admin

This lets your admin dashboard securely read all orders.

### 6a. Enable Email Authentication

1. Firebase Console → **Build** → **Authentication**
2. Click **Get started**
3. Click **Email/Password** → Enable it → Save
4. Click **Users** → **Add user**
5. Enter your admin email and a strong password
6. Save

### 6b. Update Firestore Rules to allow your admin account

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /orders/{orderId} {
      // Anyone can create an order
      allow create: if true;
      
      // Only authenticated admin can read/update
      allow read, update: if request.auth != null 
        && request.auth.token.email == "Ottecortez70@gmail.com";
      
      // Nobody can delete
      allow delete: if false;
    }
  }
}
```

Replace `Ottecortez70@gmail.com` with whatever email you used in Step 6a.

### 6c. Add Firebase Auth sign-in to your admin login

Add this to your `app.js` Firebase setup block:

```javascript
import { getAuth, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
const auth = getAuth(app);
```

Then replace `adminLogin()` with:

```javascript
async function adminLogin() {
  const email = document.getElementById('adminUser').value;
  const pass = document.getElementById('adminPass').value;
  try {
    await signInWithEmailAndPassword(auth, email, pass);
    adminLoggedIn = true;
    closeAdminLogin();
    openAdmin();
  } catch (err) {
    document.getElementById('adminErr').style.display = 'block';
  }
}
```

Now your admin dashboard is secured by Firebase Authentication — only your email+password can access it.

---

## STEP 7 — Deploy / Host Your Site on Firebase Hosting (Optional)

Firebase also offers free hosting — fast, global CDN, custom domain support.

### Install Firebase CLI

Open your computer's terminal (Command Prompt on Windows, Terminal on Mac):

```bash
npm install -g firebase-tools
```

If you don't have Node.js, install it free from **https://nodejs.org** first.

### Login and initialize

```bash
firebase login
```

Navigate to your website folder:
```bash
cd path/to/your/horlogerie-noir-folder
```

Initialize hosting:
```bash
firebase init hosting
```

When prompted:
- **"Which Firebase project?"** → Select the project you created
- **"What do you want to use as your public directory?"** → Type `.` (just a dot — your files are in the root)
- **"Configure as a single-page app?"** → Type `N`
- **"Set up automatic builds?"** → Type `N`

### Deploy

```bash
firebase deploy
```

Your site will be live at `https://horlogerie-noir.web.app` (or your project name) instantly.

To use a **custom domain** (like `www.yourstore.com`):
1. Firebase Console → **Hosting** → **Add custom domain**
2. Follow the DNS verification steps (takes 24 hours to propagate)

---

## Quick Summary — What to Do First

| Priority | Step | Time |
|---|---|---|
| 🔴 Essential | Steps 1–3: Create Firebase + Firestore | 5 min |
| 🔴 Essential | Step 4: Update app.js with your config | 10 min |
| 🔴 Essential | Step 5: Secure your database rules | 2 min |
| 🟡 Recommended | Step 6: Add Firebase Auth for admin | 15 min |
| 🟢 Optional | Step 7: Deploy to Firebase Hosting | 10 min |

---

## Troubleshooting

**"Permission denied" error in console**
→ Your Firestore Rules are blocking. Go to Step 5 and update the rules.

**Orders not showing in admin dashboard**
→ Check you pasted the correct `firebaseConfig` keys in Step 4b.

**"Module not found" error**
→ Make sure your `<script>` tags use `type="module"` in index.html.

**Firebase Console not showing orders**
→ Go to Firebase Console → Firestore Database → Click the `orders` collection. Orders appear here in real time.

---

## Support

If you get stuck at any step, email **Ottecortez70@gmail.com** — we can walk through it together.

Firebase free tier (Spark plan) allows:
- **50,000 reads per day**
- **20,000 writes per day**  
- **1 GB storage**

This is more than enough for a watch store doing hundreds of orders per month. Upgrading only needed at very high volume.
