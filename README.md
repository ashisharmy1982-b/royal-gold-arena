# ROYAL GOLD ARENA

A single-page 3D chess, 2-player Gold Carrom, and group video-meeting app with a separate protected admin dashboard.

## Files
- `index.html` — player app: 3D chess, offline/online 2-player Carrom, WebRTC group call/Meet, profile and stats.
- `admin.html` — protected administrator dashboard.
- `.github/workflows/deploy-pages.yml` — deploys the repository to GitHub Pages on pushes to `main`.

## Supabase backend
Project ref: `kmjfwvnblomeaqvnybbr`.

The browser uses only the Supabase **publishable** key. Never put a Supabase secret/service-role key in this repository or browser code.

The additive Royal Gold Arena schema has been applied to the connected Supabase project:
- `app_config`, `profiles`
- `chess_rooms`, `video_rooms`, `carrom_rooms`
- `video_signals`, `video_chat`, `chess_voice_signals`

All eight tables have RLS enabled. `carrom_rooms` is limited to signed-in players and uses RLS-protected room membership. Existing QR-app tables were not changed. Admin coin, verification and ban actions use database functions that verify the signed-in Supabase Auth email is `ashisharmy1982@gmail.com`.

## First-time setup
1. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the deployment source. The first-time enablement must be done in repository settings; the connected GitHub workflow token cannot create the Pages site for this repository.
2. After enabling Pages, open **Actions → Deploy Royal Gold Arena to GitHub Pages → Run workflow** (or push a new commit to `main`).
3. After the workflow succeeds, open:
   - Player app: `https://ashisharmy1982-b.github.io/royal-gold-arena/`
   - Admin panel: `https://ashisharmy1982-b.github.io/royal-gold-arena/admin.html`
4. In Supabase **Authentication → URL Configuration**, set the Site URL to the player URL and add both the player and admin URLs to the allowed Redirect URLs.
5. In Supabase **Authentication → Providers**, keep Anonymous sign-ins enabled for the player app and Email sign-in enabled for the admin.
6. Open the admin URL and request the secure email sign-in link for `ashisharmy1982@gmail.com`.

## Admin controls
- Live counts: registered players, active chess rooms, live video rooms.
- Search player names; credit/debit VIP coins; set/remove Blue Tick; ban/unban.
- Toggle ads; edit banner title/text/link/image and VIP offer.
- Maintenance mode, update notice and forced-update controls.
- Delete stuck chess/video rooms.

## Notes
- The schema is already applied to the connected Supabase project.
- Camera and microphone access require HTTPS (GitHub Pages provides HTTPS).
- Gold Carrom supports same-device offline play for two players and online two-player rooms using 6-character room codes. Online Carrom needs Supabase connectivity.
- Royal Meet opens the existing four-person WebRTC room in its dedicated meeting mode, with room codes and live room chat.
- TURN relay uses Metered. Open the Admin panel and set the Metered app name, credential API key, and India region under **Video Call TURN Relay**. The Metered credential API key (not the account Secret Key) is used by the browser to retrieve ICE server configuration. Until those settings are filled, calls fall back to STUN only.
- The credential API key belongs to one Metered TURN credential; never enter Metered's account Secret Key in the Admin panel or public app.
