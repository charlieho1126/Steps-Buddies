# Step Buddies build plan

December 25, 2026

We build one app for iPhone and Android, with one shared database. iPhone comes first. Stages 1 to 5 cost nothing in Apple fees, because you can test them in the free Expo Go app. Apple’s $99 a year membership is needed from stage 6.

## Stages

| Stage | What gets built | How you test it | Done when |
| --- | --- | --- | --- |
| 1. App shell and steps | The four tabs (Walk, Home & Box, Friends, Feed), your pet artwork, real iPhone steps from the phone’s step counter, and a “+1,000 Steps” test button. Sample friends and pets, saved on the phone only. | Expo Go on iPhone, or a web browser with the test button | You can walk, see your steps and move around every tab |
| 2. Accounts and database | Email sign-in, saved progress, invite codes, and access rules so players can’t change each other’s data | Same | You and Charlie sign in on two phones and see each other as friends |
| 3. Pets and blind boxes | Six-slot trays, shaking, opening boxes, choosing a main pet, evolution, and buying storage | Same | You can spend steps on a box and evolve a pet |
| 4. Stealing and ransom | Stealing, the hostage line, ransom payments, jailbreaks, and the activity feed | Same, with two accounts | One of you steals a pet and the other gets it back |
| 5. Care and trading | Dirty and sick pets, intimacy, runaways, and the trade rack | Same | Every rule in the product doc that works without Apple membership is playable |
| 6. iPhone beta | Apple Health, Apple sign-in, push notifications, and Running Mode with GPS | TestFlight | Friends install the beta and play with real steps |
| 7. Android | Health Connect, Android notifications, and testing on Android phones | Google Play internal testing | iPhone and Android friends play together |

## Who does what

Yap builds the app and database with Claude. Charlie makes the art and sets the game balance with Gemini. Charlie works one stage ahead, so finished art is waiting when the code needs it.

| Milestone | Yap with Claude | Charlie with Gemini | Finished together when |
| --- | --- | --- | --- |
| 1. App shell and steps | Four tabs, step counter, test button, project setup | Baby looks for all seven pets, tab icons, app icon | The app runs on both your iPhones |
| 2. Accounts and database | Sign-in, saved progress, friends, access rules | Blind box machine, opened and closed boxes, home backgrounds (Cardboard Box, Backyard, Sunroom). Settle the stage 3 rules with Yap. | You’re friends in the app on two phones |
| 3. Pets and blind boxes | Trays, shaking, opening, main pet, evolution | Evolved looks for each pet. Settle the stage 4 rules with Yap. | You each open a full tray and agree the prices feel right |
| 4. Stealing and ransom | Stealing, ransom, jailbreaks, activity feed | Hostage ribbon and ransom tags, dirty and sick looks, funny feed messages | You steal each other’s pets for a week, then adjust the numbers |
| 5. Care and trading | Care, intimacy, runaways, trade rack | Snacks, toys and trade rack art, notification wording | You’ve both played every feature |
| 6. iPhone beta | Apple Health, Apple sign-in, notifications, Running Mode | TestFlight page text and pictures, inviting friends, collecting feedback | Friends are playing with real steps |
| 7. Android | Health Connect, Android notifications | Play Store text and pictures, testing on Android phones | iPhone and Android friends play together |

### How to avoid getting in each other’s way

- **Separate folders:** Charlie changes `assets/`, `game_config.json` and the game design docs. Yap changes the app code and database.
- **Placeholders first:** Yap builds with temporary pictures under the final file names. Charlie’s art then replaces them with no code changes.
- **Small pull requests:** each of you works on your own branch, and the other person checks it before it’s merged.
- **One set of rules:** the project rules in `CLAUDE.md` also go in a file that Gemini’s coding tools read, so both AIs follow the same ones.

If Charlie wants to code too, visual pieces such as the box-opening animation are a good fit from stage 3. A Google AI Pro plan includes [Antigravity, Google’s coding tool](https://support.google.com/googleone/answer/14534406?hl=en), with higher limits. Agree who owns each screen before starting.

### Charlie’s art list

| Art | How many | Needed for |
| --- | --- | --- |
| Baby look for each pet | 7 | Stage 1 |
| Tab icons and app icon | 5 | Stage 1 |
| Blind box machine and boxes | 3 | Stage 3 |
| Home backgrounds | 3 | Stage 3 |
| Evolved looks: two stages, each in a Chill and an Athletic version | Up to 28 | Stage 3 |

- **Choose the seven pets first.** Single-pet pictures exist for the corgi, panda, red panda, shiba and white cat. The other two are still open.
- **Keep pets consistent.** Give Nano Banana the reference picture and that pet’s baby look each time, along with the prompt in `ART_STYLE_GUIDE.md`.
- **Export square PNGs with transparent backgrounds.** The newest version, Nano Banana 3, [can make backgrounds transparent](https://www.digitaltrends.com/computing/geminis-nano-banana-3-is-here-with-precise-object-edits-image-layers-and-transparent-backgrounds/).
- **Name files the same way every time**, such as `assets/pets/corgi/baby.png` and `assets/pets/corgi/athletic-2.png`.
- **Try one pet all the way through first.** Make all five corgi looks and check them in the app before making the rest.

## What stage 1 includes

- The Expo project, written in TypeScript, set up for iPhone, Android and web.
- Game numbers read from `game_config.json`, so you can rebalance without changing code.
- Step reading kept as a separate piece, so Apple Health and Health Connect can be added later without rewriting the game.
- The missing `.gitignore` and `.env.example` files, and the pictures moved into `assets/` as the README describes.
- Automatic tests for the step and currency rules.
- One pull request for you and Charlie to review. Nothing reaches the main branch until you merge it.

Stage 1 has no accounts, no database and no working blind boxes or stealing. Those tabs show sample content.

## Rules to decide with Charlie

None of these hold up stage 1. The last column says when each one is needed.

| Question | My suggestion | Needed by |
| --- | --- | --- |
| Does a secret pet replace a regular pet in the tray? | Make it a bonus on top, so six pulls always give all six regular pets | Stage 3 |
| What happens when you open a box with full storage? | Block the pull and offer a storage upgrade | Stage 3 |
| Is a free jailbreak too easy at 3,000 steps for three days? | Raise it to 5,000, the game’s own daily baseline, so paying a ransom is worth considering | Stage 4 |
| What if someone walks but doesn’t open the app that day? | Count missed days from the phone’s step history the next time they open it | Stage 4 |
| Could running steps be counted twice? | Take run steps out of the daily total before adding it | Stage 6 |
| Is the app called Step Buddies or Step Pets? The docs say Step Pets. | Step Buddies, to match the project | Stage 6 |

## What we need from you

- **Stage 1:** an iPhone with Expo Go, and a free Expo account. To open the same project, you and Charlie should join one Expo organization.
- **Stage 2:** your approval to create a Supabase project for the game.
- **Stage 3:** more artwork. The product doc calls for seven pets, and we have single-pet pictures of five. Each pet also needs its evolved looks, and the current pictures have white backgrounds that will need removing.
- **Stage 6:** one Apple Developer membership, $99 a year, held by you or Charlie.

## Limits before stage 6

- The iPhone step counter counts steps from the phone itself, so walking with only an Apple Watch may not show up.
- It keeps the past seven days of steps, so a longer gap between opens loses the older days.
- The web version and Expo Go on Android use the test button instead of real steps.
