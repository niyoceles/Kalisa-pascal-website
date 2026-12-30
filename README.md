# KALISA Pascal — Private Driver Rwanda

React 19 and Vite power this single-page site. The form opens a prefilled WhatsApp request. Customers send it themselves and Pascal confirms the ride. The site has no booking database or server.

## Local development

Use Node.js 20.19+ or 22.12+ and npm.

```sh
npm ci
cp .env.example .env.local
# Fill in both public contact fields before starting Vite.
npm run dev
```

Edit components and booking logic in `src/main.jsx`, styles in `src/styles.css` and metadata in `index.html`. The road image in `public/assets` is illustrative.

Run `npm run build` followed by `npm run preview` to check the production site.

## Firebase Hosting

Select your own project locally with the Firebase CLI. Verify the Spark plan in the Firebase console before publishing. Use standard Hosting. Install the Firebase CLI with `npm install -g firebase-tools` if needed.

```sh
firebase login
firebase use --add
# Choose the project and enter default as the alias.
firebase target:apply hosting website YOUR_SITE_ID
npm run deploy
```

The Hosting predeploy hook builds the site into `dist`. Only Hosting is deployed.

## Privacy

Keep .env.local and .firebaserc on your machine. Vite embeds VITE_ values in the public website. Only use contact details intended for visitors. Never put credentials or private keys in client code, public files, or VITE_ variables.

Use your GitHub no-reply email for commits and review staged files before pushing.
