# Certificate issuing and verification portal

This is a Firebase-backed certificate system for the static GitHub Pages site at `/certificates/`.

## Included

- Firebase email/password authentication for issuers.
- Server-side authorisation using Firebase custom claim `admin: true`.
- Callable Cloud Functions for issue, list, revoke and public verification.
- Firestore rules deny all direct client access; the Admin SDK is used only on the server.
- Unique IDs in the form `KR-YYYY-XXXXXXXX`.
- PDF certificate generation in the browser with a QR code that opens the public verification URL.
- Public verification shows recipient, achievement, issuer, issue date and current validity state.
- Expiry is evaluated at verification time; revocation is stored server-side and immediately reflected.

## Deploy setup

1. Create a Firebase project at https://console.firebase.google.com/ and register a Web app.
2. Enable **Authentication → Email/Password** and create your issuer user.
3. Create a Firestore database.
4. Install Firebase CLI: `npm install -g firebase-tools`; sign in with `firebase login`.
5. In this folder, copy `firebase-config.example.js` to `firebase-config.js` and fill in the Firebase Web app config. Do not add a service-account JSON or private key to this website.
6. From this folder run `firebase use --add` and select your Firebase project. Then run `firebase deploy --only firestore:rules,functions`.
7. Grant the issuer custom claim from a trusted local machine. Download a service-account key from Firebase Console → Project settings → Service accounts, store it OUTSIDE this repository, and run the following script locally. Never upload that key.

```bash
cd certificates/functions
npm install
cd ..
```

Create a temporary local file named `grant-admin.cjs` in this folder:

```js
const admin = require('./functions/node_modules/firebase-admin');
const serviceAccount = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);
admin.initializeApp({credential:admin.credential.cert(serviceAccount)});
const email = process.argv[2];
if (!email) throw new Error('Usage: node grant-admin.cjs issuer@example.com');
(async () => {
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, {admin:true});
  console.log('Issuer permission granted to', email);
  process.exit(0);
})();
```

Run it in PowerShell after setting the path to the service-account file:

```powershell
$env:GOOGLE_APPLICATION_CREDENTIALS="C:\secure\firebase-service-account.json"
node .\grant-admin.cjs your-issuer-email@example.com
Remove-Item Env:GOOGLE_APPLICATION_CREDENTIALS
```

Delete the temporary script after use. Sign out and sign back in to refresh the custom claim.

## Publish the website

The repository's GitHub Pages workflow uploads the repository root. After the files are committed, the portal will be available at:

`https://gamer631.github.io/thwebkris/certificates/`

The public verification callable needs deployed Cloud Functions and billing-enabled Firebase/Google Cloud configuration. Firebase may require the Blaze plan for Cloud Functions deployment. Set budget alerts and review regional pricing before enabling production use.

## Security and operations

- Never expose a Firebase Admin service-account key in browser code or Git.
- Keep issuer accounts private; do not enable public account creation.
- Use a dedicated issuer email and strong password; enable multi-factor authentication where available.
- Review issued credentials before distributing PDFs. Revocation is permanent in this dashboard.
- Verification confirms that this issuer's database contains a record and its current status. It does not prove a course is accredited, regulated or recognised by a government or third party.
- Public verification reveals the recipient's name, credential title, issuer and dates. Obtain recipient consent before issuing a public record.
- Configure Firebase App Check and monitoring before wide public launch.
- PDF and QR libraries are loaded from public CDNs; pin and self-host dependencies for a hardened production release.
