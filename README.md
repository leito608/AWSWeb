# Lotto Lens

A Thai lottery statistics dashboard built with Next.js. The app reads `lotto_history.csv` at build time, displays the latest draw, charts two-digit result frequencies, and lets visitors search the history. Dates use the Buddhist Era from the file. The three-digit column is the last three digits of the first prize, not a separate prize.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test` for parser and statistics tests, or `npm run build` to check the production build.

## Update the data

Replace or update `lotto_history.csv` using its existing five-column header and `DD/MM/YYYY` Buddhist Era dates. Values may omit leading zeroes; the app restores them. Invalid rows cause the build to fail. Rebuild and redeploy after updating the CSV; data is not fetched automatically.

## Deploy to AWS Amplify Hosting

Push this project, including the CSV and lockfile, to a Git repository and connect it to an Amplify Hosting app. Amplify detects Next.js and uses the included `amplify.yml` build settings. This project uses Next.js 15, which is supported by Amplify Hosting. Choose a build image with Node.js 20.9 or later. Each push to the connected branch triggers a new deployment.

Historical results are not predictions. Verify results against official sources.
