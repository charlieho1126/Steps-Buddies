# App design

The app should feel **cozy and cute**. The pets are the stars, and everything else is the little world they live in. `ART_STYLE_GUIDE.md` covers the pet pictures; this file covers the app around them.

- **Places, not pages.** Walk is a meadow path under a lilac sky. Home & Box is a lilac room with wooden shelves. Friends is mint, and Feed is peach. Keep each tab's ground color.
- **Pets stand on things.** Use transparent pictures with the feet at the bottom edge, so pets stand on paths, shelves and hills. Don't put them in white squares.
- **Colors** live in `src/ui/theme.ts`. Teal is for buttons and progress. Gold is for steps to spend, ransoms and things worth noticing. Text is plum, never gray or black.
- **Type:** Baloo 2 for titles, names and buttons. The phone's own font for everything else.
- **Motion:** pets hop when you earn steps. Keep other motion small, and respect the phone's Reduce Motion setting.
- **Words:** short, warm and plain. Say what happened and what to do next.

The layouts follow the iOS guidance in [Impeccable](https://github.com/pbakaus/impeccable), an open-source design skill for AI coding tools.
