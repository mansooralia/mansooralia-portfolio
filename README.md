# Mansoor Ali – Executive Portfolio (React + TypeScript)

A responsive executive portfolio built from the supplied Mansoor Ali AI Studio Portfolio Website Build Brief. It positions the profile around technology delivery, programme management, engineering leadership and IT operations.

## Stack

- React + TypeScript + Vite
- React Router
- Firebase Authentication, Firestore and Storage
- React Hook Form / Zod dependencies included for expanded form validation
- Lucide icons
- CSS design system (no UI framework dependency)

## Run locally

1. Install Node.js 20 or later.
2. Copy `.env.example` to `.env.local`.
3. Create a Firebase project and add a Web App.
4. Populate the `VITE_FIREBASE_*` values in `.env.local`.
5. Set `VITE_ADMIN_EMAILS` to a comma-separated list of authorised admin emails.
6. Run:

```bash
npm install
npm run dev
```

Build with `npm run build`.

## Firebase setup

Enable Email/Password authentication. Create the authorised admin user in Firebase Authentication. Set the exact same admin email in `VITE_ADMIN_EMAILS`, `firestore.rules`, and `storage.rules`. Deploy the Firestore and Storage rules after replacing `REPLACE_WITH_ADMIN_EMAIL`.

The browser Firebase configuration is public client configuration; it is not a service-account credential. Never place service-account JSON, private API keys, or privileged secrets in `VITE_` variables.

### Firestore collections

The admin UI exposes these collections: `siteSettings`, `profile`, `metrics`, `capabilities`, `experience`, `projects`, `leadership`, `skills`, `education`, `assets`, and `inquiries`.

Public content records should contain `isPublished: true` and `sortOrder`. The public website currently renders the verified sample content from `src/data/seed.ts`; connect the repository reads to the public sections as the next integration step. Admin JSON editor saves Firestore documents and uploads files to Storage.

### Resume

Admin uploads a PDF to Storage and records its URL in `assets/resume` and `siteSettings/resume`. The current public hero intentionally uses “Request Resume” until the published resume URL is wired into the public profile data. Replace this with a download link when the resume is uploaded and published.

### Contact form

The public contact form currently reports that the backend is not configured. A callable Firebase Function is provided at `functions/index.js` (`submitInquiry`) and uses Firebase App Check. Deploy it, initialise App Check in the client, and connect the form to the callable before presenting it as a working submission form. Add rate limiting / abuse monitoring and an email notification integration before production use. Do not claim successful submission until the function confirms it.

Deploy functions:

```bash
cd functions
npm install
firebase deploy --only functions
```

## Admin and security notes

- `/admin` is protected by Firebase Authentication and an explicit email allow-list.
- Firestore rules deny public writes and restrict inquiry reads to the admin.
- Storage writes are admin-only with MIME and size restrictions.
- Client-side allow-list checks improve UX but are not the security boundary; Firestore and Storage rules are authoritative.
- The sample rules use a single admin email placeholder. Replace it before deploying. For multiple admins, use custom claims or a maintained allow-list strategy in trusted server code.

## Deployment

Build with `npm run build`; deploy `dist/` to Firebase Hosting, Cloudflare Pages or another static host. Configure SPA rewrites so routes such as `/admin` resolve to `index.html`. Configure the canonical URL and domain DNS only after selecting the production host.

## MongoDB Atlas migration path

`src/lib/repositories/contentRepository.ts` defines the persistence interface. `FirebaseContentRepository` is the active implementation. `MongoContentRepository` is deliberately a documented extension point, not a fake connection. To migrate, implement the interface through a trusted Node.js/Express or serverless API, add server-side authentication and role-based authorisation, store structured content in Atlas, and keep binary files in Firebase Storage, S3 or equivalent. Never connect to MongoDB directly from the browser.

## Current implementation status

- Responsive public portfolio sections and mobile navigation: implemented.
- Verified sample profile, metrics, experience, expertise, case studies, leadership framework, technology exposure and education: included.
- Project detail modal: implemented.
- Theme toggle and reduced-motion handling: implemented.
- Firebase client initialisation and modular repository interface: included.
- Firebase email/password sign-in and `/admin` editor: included; requires Firebase project setup and deployed rules.
- Storage upload helpers and admin upload controls: included; requires Firebase setup and Storage rules.
- Contact backend function: source included; deploy and connect App Check/client call before use.
- Public Firestore-driven rendering, resume download wiring, live contact form submission, profile image rendering and complete CRUD/reordering UI: remaining integration work.
- Automated tests and production security review: not included.

Do not deploy as a finished production CMS until the remaining integration items and acceptance tests are completed.


## Cloud Run container deployment

A Dockerfile and Nginx configuration are included for serving the built React SPA on port 8080. The container is suitable for Cloud Run. Build arguments are used for Vite public client configuration; never pass service-account keys or private credentials as build arguments.

From Cloud Shell, after uploading and extracting this project:

```bash
gcloud config set project mansooralia-portfolio
gcloud builds submit --tag asia-south1-docker.pkg.dev/mansooralia-portfolio/portfolio/website:v1
gcloud run deploy mansooralia-website \\
  --image asia-south1-docker.pkg.dev/mansooralia-portfolio/portfolio/website:v1 \\
  --region asia-south1 \\
  --platform managed \\
  --allow-unauthenticated
```

Before building, create the Artifact Registry Docker repository:

```bash
gcloud artifacts repositories create portfolio \\
  --repository-format=docker \\
  --location=asia-south1 \\
  --description="Mansoor Ali portfolio container images"
```

For a production build with Firebase configured, supply only the Firebase web-app client configuration values as Vite build arguments. These are browser-visible configuration, not privileged secrets. Configure Firebase Security Rules and authorised admin identities independently. Review Cloud Run, Cloud Build and Artifact Registry charges before deployment; budget alerts do not cap spending.
# mansooralia-portfolio
