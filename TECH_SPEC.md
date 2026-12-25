# Technical Specification & Architecture (MVP)

## 1. Recommended Tech Stack

- **Mobile Framework:** **Expo (React Native + TypeScript + Dev Client)**
  - Single codebase for iOS & Android.
  - Step tracking libraries: `react-native-health` (iOS HealthKit) and `react-native-health-connect` (Android Health Connect).
  - Phase 1 UI/gameplay testing runs smoothly in **Expo Go** using a mock step button.
  - Phase 2 native health testing uses **EAS Build (Dev Client)** and **TestFlight** (up to 100 internal friends, no App Store review required).
- **Backend & Database:** **Supabase**
  - PostgreSQL + Auth (Apple / Google Sign-In) + Edge Functions (atomic transactions & daily cron jobs).
- **Push Notifications:** Expo Push Notifications / FCM.
- **Friend Invites:** 6-character unique `invite_code` + Deep Link.

---

## 2. Health API & Store Review Notes

1. **iOS (`HealthKit`)**
   - Requires a paid Apple Developer account ($99/year).
   - Filter out manually entered steps (`HKMetadataKeyWasUserEntered == true`).
   - Add `NSHealthShareUsageDescription` in `app.json` / `Info.plist`.
   - Never use health data for ads or third-party tracking.
2. **Android (`Health Connect`)**
   - Replaces deprecated Google Fit API.
   - Declare fitness/gamification purpose in Google Play Console when publishing.
3. **Running Mode**
   - Implemented as an **active foreground session** (Foreground Service + GPS speed >= `6.0 km/h` or cadence >= `140 spm`) to avoid sensitive "Always Allow Background Location" review hurdles.

---

## 3. Core PostgreSQL Schema (Supabase)

**Built so far:** `supabase/migrations/` is the source of truth. It has `users` (name and invite code) and `game_saves` (each player's whole game as one JSON document). Row Level Security limits players to their own rows. The tables below are the target design. Balances and pets must move out of `game_saves` into server-controlled tables before stealing is built, because players can edit their own save.

```sql
-- 1. Users
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  username TEXT NOT NULL,
  invite_code TEXT UNIQUE NOT NULL,
  step_balance INT DEFAULT 0,
  today_steps INT DEFAULT 0,
  storage_capacity INT DEFAULT 3,
  hostage_capacity INT DEFAULT 1,
  active_main_pet_id UUID,             -- Resets to NULL at 00:00 local time
  last_active_date DATE,
  push_token TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Friendships
CREATE TABLE friendships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  friend_id UUID REFERENCES users(id),
  status TEXT DEFAULT 'accepted',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, friend_id)
);

-- 3. Blind Box Virtual Trays (6-slot no-duplicate guarantee)
CREATE TABLE blind_box_sets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  series_id TEXT NOT NULL,
  slots JSONB NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. User Pets
CREATE TABLE user_pets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES users(id),
  species_id TEXT NOT NULL,
  is_secret BOOLEAN DEFAULT FALSE,
  total_growth_steps INT DEFAULT 0,
  running_growth_steps INT DEFAULT 0,
  evolution_stage INT DEFAULT 0,       -- 0: Baby, 1: Stage 1, 2: Stage 2
  evolution_branch TEXT,               -- 'chill' | 'athletic'
  intimacy INT DEFAULT 100,
  status TEXT DEFAULT 'healthy',       -- 'healthy' | 'dirty' | 'sick' | 'hostage' | 'runaway' | 'trading'
  runaway_host_id UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Hostage & Ransom Records
CREATE TABLE hostage_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id UUID REFERENCES user_pets(id),
  owner_id UUID REFERENCES users(id),
  thief_id UUID REFERENCES users(id),
  base_ransom INT NOT NULL,            -- 1500 (regular) / 3000 (secret)
  accumulated_ransom INT DEFAULT 0,
  paid_ransom INT DEFAULT 0,
  owner_streak_days INT DEFAULT 0,     -- Auto-jailbreak at 3
  status TEXT DEFAULT 'active',        -- 'active' | 'rescued' | 'jailbroken'
  stolen_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- 6. Activity Logs
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES users(id),
  target_id UUID REFERENCES users(id),
  event_type TEXT NOT NULL,            -- 'steal' | 'rescue' | 'jailbreak' | 'secret_pull' | 'runaway'
  payload JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 4. Key Server Transactions (Edge Functions / RPC)

1. **Daily 00:00 Reset:** Unlock `active_main_pet_id`, mark inactive users' pets `dirty/sick` after 2 days, increment `owner_streak_days` for active hostages and trigger `jailbroken` at 3 days.
2. **`sync_steps(delta_steps, mode)`:** Credit `step_balance` (1.0x walk / 1.5x run), add growth steps to locked Main Pet, and increase `accumulated_ransom` on all active hostages walked by this user (capped at `10,000`).
3. **`steal_pet(target_pet_id)`:** Verify balance >= 500, hostage count < `hostage_capacity`, max 1 hostage per friend, and target pet is unlocked/available. Deduct 500 steps, create `hostage_records`, and send Push Notification.
