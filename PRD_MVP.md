# MVP Product Requirements Document: Step Pets

## 1. Product Positioning & Core Loop

- **Positioning:** A friends-only (no global leaderboards) casual step-tracking, blind-box pet collection, and playful social PvP mobile game.
- **Language:** **English-only** for V1 MVP.
- **Core Goal:** Turn daily walking and running into a fun social habit through Pop Mart-style blind box collecting, pet evolution, and hilarious friend-vs-friend pet-napping.
- **Anti-Cheat Strategy:** Because leaderboards and interactions are strictly among real-life friends, **no heavy anti-cheat ML is needed**—only filter out manually entered steps flagged by iOS/Android health APIs.
- **Core Loop:**
  > Walk / Run to earn Steps (Currency) → Pull Blind Boxes & Expand Storage → Lock Daily Main Pet to Evolve → Spend Steps (Care, Defense, or Pay to Steal Friends' Pets for Ransom) → Push Notifications & Group Chat Banter → Stay Active

---

## 2. Core Gameplay Modules

### 2.1 Step Earning & Running Mode
1. **Daily Walking (Passive Sync)**
   - On app open, sync incremental daily steps from iOS `HealthKit` or Android `Health Connect`.
   - **Conversion:** 1:1 into spendable Steps (currency) and active squad progress.
   - **Street Encounters:** Every `3,000` walking steps triggers a random encounter dropping **Blind Box Shards** or **Free Shake Cards** (never free full pets, preserving blind box excitement).
2. **Running Mode (Active Session)**
   - Players tap **"Start Run"** to activate GPS speed + cadence tracking for a dedicated workout session.
   - **Perk 1 (Bonus Currency):** Running steps earn **1.5x** spendable Steps.
   - **Perk 2 (Rare Encounters):** Exclusive chance to catch rare running-only pet species.
   - **Perk 3 (Blind Box Bonus):** Every `1 km` completed awards `1` **Free Shake Card**.
   - **Perk 4 (Express Rescue):** Running steps count **2x** toward paying down a kidnapped pet's ransom.

### 2.2 Pop Mart-Style Blind Box System (Primary Step Sink)
- **Series & Secret Pet:** V1 launches with 1 themed series containing **6 Regular Pets + 1 Secret Pet (3% drop rate)**.
- **Virtual Full-Box Guarantee (No Duplicates per Box):**
  - Each player is assigned a virtual 6-slot tray.
  - Pulling from the same tray **never yields duplicates**—6 pulls guarantee all 6 regular pets (each pull also has an independent chance to replace the slot with the Secret Pet).
  - Once all 6 slots are opened, a fresh tray spawns.
- **Pull Cost:** `5,000` Steps per box.
- **Shake-to-Eliminate Mechanic:**
  - Before opening a chosen box, players can spend `500` Steps (or 1 Free Shake Card) to shake it.
  - The system eliminates 1 wrong pet and displays a playful weight/sound hint (max 2 shakes per box).
- **Duplicate Handling (Player Choice):**
  1. **Convert to Evolution XP:** Automatically adds `3,000` evolution steps to the matching pet.
  2. **Friend Trade Rack:** List the duplicate on your Trade Rack for 1-on-1 swaps with friends (`300` Steps shipping fee per side to curb inflation).

### 2.3 Main Pet & Evolution System
- **Daily Lock:** Players choose 1 pet per day as their **Main Companion** walking beside them. While locked, the Main Pet is **immune to being stolen**.
- **12:00 AM Reset Risk:** At `00:00` local time every day, the lock resets. If the player forgets to open the app and re-lock their Main Pet, it becomes vulnerable to friends.
- **Co-Evolution:**
  - Only the active Main Pet accumulates **Growth Steps**.
  - **3-Stage Evolution:** `0` steps (Baby) → `20,000` steps (Stage 1: Accessories) → `80,000` steps (Stage 2: Awakened / Quirky Form).
  - **Branching Paths:** Based on the ratio of **Walking vs. Running** growth steps (`>= 30%` running triggers the **Athletic** branch; otherwise **Chill** branch).

### 2.4 Home Storage & Pet Care
- **Storage Expansion:** Starts with `3` slots. Each additional slot costs `8,000` Steps (visual home upgrades from Cardboard Box → Backyard → Sunroom).
- **Care & Intimacy:**
  - Missing `2` consecutive days makes home pets **Dirty** or **Sick** (one-tap clean/heal costs `1,000–2,500` Steps).
  - Neglecting home pets (always walking the same Main Pet) lowers intimacy and triggers small requests (snacks/toys). At 0 intimacy, the pet **runs away to the friend with the highest daily steps** (never permanently deleted—win it back by walking and buying its favorite treat).

### 2.5 Pet-Napping, Hostage Squad & Ransom Economy (Core Social PvP)
- **Stealing Rules:**
  - Prepay **`500` Steps** per steal attempt.
  - Valid targets: Any idle pet in a friend's Storage, or an unlocked Main Pet after 12:00 AM.
  - **Anti-Monopoly Cap:** Maximum **1 stolen pet per friend** at any given time.
- **Main + Hostage Squad:**
  - Squad formation: **1 Main Pet + up to 5 Stolen Hostages** walking in a line on a ribbon.
  - Hostage slots start at `1`; slots 2–5 unlock for `5,000` / `10,000` / `20,000` / `35,000` Steps.
  - **Dual-Progress Logic:** When the thief walks, their Main Pet gains evolution steps, while **each Hostage does NOT evolve—instead, its ransom increases by +1 Step per step walked** (up to the ransom cap).
- **Ransom & Anti-Inflation Split:**
  - **Base Ransom:** `1,500` Steps (Regular) / `3,000` Steps (Secret Pet).
  - **Ransom Cap:** `10,000` Steps max.
  - **Payment Options:** Pay immediately using saved Step balance, or chip away via an **Installment Rescue Bar** (Running Mode counts 2x).
  - **Jailbreak Pity Mechanic:** If the original owner hits `3,000` steps/day for `3` consecutive days, the pet automatically **breaks out and runs home** regardless of remaining ransom.
  - **Anti-Inflation Split:** When ransom is paid, **80% is burned by the system** and **20% is awarded to the thief**.
    - *Strategic balance:* Break-even is `2,500` Steps (`500 / 0.20`). Walking a full squad of 5 hostages returns `5 × 20% = 100%` of the thief's walked steps as bonus rewards.

---

## 3. MVP App Navigation (Minimal 4 Tabs)

1. **Walk (Home)**
   - Header: Today's Steps, Step Balance, **"Start Run"** button.
   - Centerpiece: Main Pet leading up to 5 kidnapped friend pets on a pastel ribbon, with live ransom tags above each hostage.
   - Alerts: Prominent banner if today's Main Pet isn't locked yet; active Rescue Progress Bar if your own pet was stolen.
2. **Home & Box (Storage & Blind Box)**
   - Top: Pop Mart-style Blind Box machine (6-slot virtual tray, shake-to-eliminate, unbox animation).
   - Bottom: Owned pets grid (intimacy, evolution progress, dirty/sick indicators), Switch Main, One-Tap Care, Expand Storage, and Friend Trade Rack.
3. **Friends (Social & Steal)**
   - Top: One-tap **"Copy Invite Link / Room Code"** to add friends instantly.
   - List: Friends' daily steps, stealable pet count, unlocked Main indicator, and Secret Pet badge.
   - Friend Profile: View their home, pay 500 Steps to steal, or browse their Trade Rack.
4. **Feed (Activity & Banter Log)**
   - Timeline of key events (Secret pulls, steals, rescues, jailbreaks, runaways) synced with mobile Push Notifications.

---

## 4. Out of Scope for V1 MVP

- Free-form drag-and-drop room decoration (use fixed slots in V1).
- Global leaderboards, stranger matchmaking, or heavy accelerometer anti-cheat ML.
- In-app purchases (IAP) and ads.
- In-app chat (friends roast each other in WhatsApp / iMessage).
