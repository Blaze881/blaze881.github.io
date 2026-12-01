# Store Apps+Games (Windows Phone → Android)

Static site (HTML/CSS/JS, no build step). Languages: Italiano, English, Español, Français, Deutsch.

## Publish on GitHub Pages
1. Create a repository and upload the contents of this folder (including `.nojekyll`).
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Open `https://<user>.github.io/<repo>/`.

Open it through a web server (GitHub Pages or `python3 -m http.server`): `fetch` does not work from `file://`.

## Admin (`admin.html`)
Edit apps and collections, then either download `data/store.json` and commit it, or publish directly:
Admin → GitHub tab → owner, repository, branch and a fine-grained personal access token
(Repository permissions → Contents: Read and write). The token stays in your browser only.
The page is public; the token is what protects the data.

## Structure
- `data/store.json`: apps, collections, promos (per-language fields: `en`, `it`, `es`, `fr`, `de`; fallback `en`)
- `js/i18n.js`: interface strings and language list. To add a language, add it to `LANGS` and `I18N`.
- `images/`: icons, tiles and screenshots (admin uploads land here)

Unofficial project. Windows Phone and app names belong to their owners.

## Reviews (real users, moderated)
GitHub Pages cannot store data, so reviews use a free Supabase project.
1. Create a project at supabase.com, then SQL Editor → paste `supabase/setup.sql` → Run.
2. Authentication → Providers → Email: turn **off** "Allow new users to sign up". Authentication → Users → Add user (your admin email + password).
3. Project Settings → API: copy the Project URL and the `anon` public key into `data/config.json`
   (`{"supabaseUrl":"https://xxxx.supabase.co","supabaseKey":"<anon key>"}`) and commit it. The anon key is meant to be public; row-level security limits what it can do.
4. Visitors send reviews from each app page; they stay hidden until you approve them in Admin → Reviews (log in with the user from step 2).
Never put the `service_role` key anywhere in the site.

Limits: spam protection is a hidden field, a one-minute pause and one review per app per browser (client side only). Moderation is the real filter.
