# ROYAL GOLD ARENA

A single-page 3D chess and VIP video-call app with a separate protected admin dashboard.

## Files
- `index.html` — player app: 3D chess, online rooms, WebRTC video call, profile and stats.
- `admin.html` — protected administrator dashboard.
- `.github/workflows/deploy-pages.yml` — deploys the repository to GitHub Pages on pushes to `main`.

## Supabase backend
Project ref: `kmjfwvnblomeaqvnybbr`.

The browser uses only the Supabase **publishable** key. Never put a Supabase secret/service-role key in this repository or browser code.

The additive Royal Gold Arena schema has been applied to the connected Supabase project:
- `app_config`, `profiles`
- `chess_rooms`, `video_rooms`
- `video_signals`, `video_chat`, `chess_voice_signals`

All seven tables have RLS enabled. Existing QR-app tables were not changed. Admin coin, verification and ban actions use database functions that verify the signed-in Supabase Auth email is `ashisharmy1982@gmail.com`.

## First-time setup
1. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the deployment source.
2. After the Pages workflow succeeds, open:
   - Player app: `https://ashisharmy1982-b.github.io/royal-gold-arena/`
   - Admin panel: `https://ashisharmy1982-b.github.io/royal-gold-arena/admin.html`
3. In Supabase **Authentication → URL Configuration**, set the Site URL to the player URL and add both the player and admin URLs to the allowed Redirect URLs.
4. In Supabase **Authentication → Providers**, keep Anonymous sign-ins enabled for the player app and Email sign-in enabled for the admin.
5. Open the admin URL and request the secure email sign-in link for `ashisharmy1982@gmail.com`.

## Admin controls
- Live counts: registered players, active chess rooms, live video rooms.
- Search player names; credit/debit VIP coins; set/remove Blue Tick; ban/unban.
- Toggle ads; edit banner title/text/link/image and VIP offer.
- Maintenance mode, update notice and forced-update controls.
- Delete stuck chess/video rooms.

## Notes
- The schema is already applied to the connected Supabase project.
- Camera and microphone access require HTTPS (GitHub Pages provides HTTPS).
- STUN servers are configured. No TURN credentials are configured yet; some mobile networks may need a TURN provider for reliable peer-to-peer calls.
- Gold Carrom and 8-Ball Pool remain the original Coming Soon slots.
