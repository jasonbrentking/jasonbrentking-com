# jasonbrentking.com

Plain static site (HTML, CSS, and a small menu script). No build step.

## Pages

- Home, About, Speaking, Advisory, Contact
- `/work` redirects to `/advisory` (301)
- Insights is not published. `/insights` redirects to `/`

## Netlify

- Base directory: (empty)
- Build command: (empty)
- Publish directory: `.`

Set in `netlify.toml`. Do not change DNS or email records from this repo.

Forms:

- `contact` on the contact page
- `routing` on the home page

Both use Netlify Forms with a honeypot field named `bot-field`.

## Open items

- Talk titles on the speaking page are the five existing topics. Final titles are still pending.
- No essays are published.
