# KALISA Pascal — Private Driver Rwanda

[Live website](https://kalisa-pascal.web.app/)

React and Vite build a static site for Firebase Hosting. The booking form opens a WhatsApp draft. Customers send it themselves and Pascal confirms the ride. The website has no booking database.

## Deploy an update from this workspace

Run commands in the project root, where `package.json` lives. If you just cloned the repository, complete the one-time setup below first.

### 1. Review your changes and check the destination

Save your edits in the editor, then run the following commands.

```sh
git status --short
git diff
firebase target
```

Under Hosting, check for `website (kalisa-pascal)`. If it is missing or different, follow step 4 of the one-time setup before deploying. Firebase builds the files on disk, including uncommitted edits. Pushing to GitHub does not deploy the site.

### 2. Test the production build locally

If dependencies changed, run `npm ci` first.

```sh
npm run build
npm run preview
```

Open the local URL printed by Vite. Check your update, mobile navigation and booking form. Verify the WhatsApp draft without sending it. Press `Ctrl+C` to stop the preview.

### 3. Publish to Firebase Hosting

```sh
npm run deploy
```

This runs `firebase deploy --only hosting`. The predeploy hook in `firebase.json` automatically rebuilds `dist/`. Only the mapped Hosting site is updated. Wait for `Deploy complete!` and check the printed URL.

### 4. Verify the live release

```sh
curl -fsSL https://kalisa-pascal.web.app/ -o - | cmp - dist/index.html && echo "Live HTML matches the build"
```

Open [the live site](https://kalisa-pascal.web.app/) in a private window and confirm the updated content. If the HTML differs, confirm the target and retry after a short wait.

### 5. Save source changes to GitHub

Skip this step if you only changed local settings. Stage only intended files. This example assumes you edited the booking form.

```sh
git config user.email
git add src/main.jsx
git diff --cached
git commit -m "Update booking form"
git push origin main
```

Check that the email is your GitHub no-reply address before committing. If the work is already committed, run only `git push origin main`.

## One-time setup on a new computer

### 1. Get the source and dependencies

Install Git, Node.js 22.12+ with npm, and the Firebase CLI. Skip cloning if you already have the project open.

```sh
git clone https://github.com/niyoceles/Kalisa-pascal-website.git
cd Kalisa-pascal-website
node --version
npm --version
npm ci
npm install -g firebase-tools
firebase --version
```

### 2. Configure the public contact details

```sh
cp -n .env.example .env.local
nano .env.local
```

Set `VITE_PHONE` to the WhatsApp number with country code, digits only. Set `VITE_INSTAGRAM` to the username without the @ sign. Optionally set `VITE_ALT_PHONE` to a second call-only number in the same format and `VITE_EMAIL` to a public business email. In nano, press `Ctrl+O`, Enter, then `Ctrl+X`. Restart Vite after editing these values.

### 3. Sign in and select the existing project

```sh
firebase login
firebase projects:list
firebase use --add
```

Sign in with an account that can deploy to **Kalisa-Pascal**. Choose that existing project and enter `default` as the alias. Use standard Firebase Hosting on Spark. The repository already includes `firebase.json`, so skip Firebase initialization.

### 4. Map the website target

```sh
firebase hosting:sites:list
firebase target:apply hosting website kalisa-pascal
firebase target
git check-ignore .env.local .firebaserc
```

Confirm that the site list includes `kalisa-pascal.web.app` before applying the mapping. The target must show only `kalisa-pascal` under `website`. Both local files should appear in the ignore check. Return to the deployment steps above.

## Editing and troubleshooting

- Run `npm run dev` for live editing. Components and booking logic live in `src/App.jsx`, styles in `src/styles.css`, metadata in `index.html` and images in `public/assets/`. The road image is illustrative.
- For an expired login or HTTP 401, run `firebase login --reauth`, complete browser sign-in and retry.
- For missing contact values, check both fields in `.env.local` and rebuild.
- To undo a bad release, open Firebase Console, choose the project and the `kalisa-pascal` Hosting site, then roll back to the last working release in its release history. Correct the source before deploying again.

## Privacy

Keep `.env.local` and `.firebaserc` local. Never commit credentials, private keys or logs. Vite embeds public contact values in the deployed website. Never store secrets in `VITE_` variables, client code or `public/`.

The production build pre-renders the homepage before React takes over in the browser. If the public domain changes, update the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml` together.
