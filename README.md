# Smart Automatic Irrigation System

MN / 4Hs · Bhavyesh Patel · GTU Design Thinking · Group G12

A digital prototype of an automatic irrigation system. The static project includes the inventory, component models, two wiring references, enclosure assembly, build guide, firmware studio, serial simulation, watering simulation and verification checklist. The rover card retains the original selection dialog.

## Open the app

Open index.html with the folder intact in a modern browser, or use a local origin for consistent browser storage and Web Crypto support.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ in the browser. There is no build, package installation or backend. The first visit to Static Prototype loads local scripts, CAD and documents. Keep every file together when copying the app.

## Accounts and access

- Viewer enters without a password. Viewers can inspect enabled sections and operate simulations. They cannot save changes to sketches, wiring documents, build guides or verification records.
- Users hetansh, bhavyesh, utsav and himali can edit firmware logic in Code Studio, upload or remove wiring files, and update the Build Guide by default.
- Admin phantom48 has full access. Select the account button at the top right, then **Admin panel**. Choose All viewers or a specific User. Changes apply immediately. Hiding every document tab for a section hides that section too. Disabling a User signs them out of other open tabs on this origin.
- The Admin can also apply a group-wide sketch or verification grant in the relevant section. This replaces individual grants for that action. User verification editing starts off on a fresh profile.
- For a password change choose **Change password**. Enter the current password, the new password and confirmation. An Admin reset requires the Admin password. Starter passwords are distributed separately.

### Scope of protection

This is a client-side teaching application. The directory contains salted PBKDF2-SHA256 verifiers. Anyone who can load the site can download its static assets, inspect its scripts or override local behavior. Do not store secrets, real student records or private documents here. For enforced, shared access use server-side authentication, authorization and protected asset storage before publishing sensitive material.

Sign-in lives in memory per tab. Reloading requires a new sign-in. Access settings and changed password verifiers use localStorage. Sketches and document changes use IndexedDB. The Admin settings synchronize across tabs on the same origin in the same browser profile. Independent devices, private windows, preview domains and production domains have separate stores. Clearing site data restores bundled accounts and defaults and removes local work. Back up edited files before clearing anything. Overrides do not modify GitHub or replace the simulation engine.

## Project map

| Path | Purpose |
| --- | --- |
| index.html | Entry point with the original screen markup and embedded firmware text |
| css/ | Original screen styles and scoped account dialog |
| js/portal.js | Live identity, visibility rules and per-user edit grants |
| js/auth.js and js/directory.js | Account verifiers, password changes and Admin reset |
| js/admin.js and js/router.js | Account UI and hash navigation without page reloads |
| js/prototype/ | Individual lab, guide, simulation, verification and code modules |
| js/manifest.js and assets/ | Ordered local data chunks loaded on first entry to the static project |
| 404.html and vercel.json | Custom missing-page view and static deployment headers |
| robots.txt, sitemap.xml and llms.txt | No indexing requested. No public URLs advertised. |

## Vercel

1. Confirm the app files on the master branch of PBhavyesh048/SIS. The original main branch remains separate.
2. In Vercel use Add New → Project. Grant the GitHub integration access to this private repository and choose Import.
3. Choose Other, repository root, no install or build command, and the default output directory. The app is at the root.
4. Set Settings → Environments → Production → Branch Tracking to master. Vercel may initially choose main. Save, then deploy the master commit explicitly from Deployments → Create Deployment. Use the production domain after the deployment shows Ready and Production.
5. For subsequent releases, push reviewed commits to master. Keep the project protected if its contents should be private.

## Acceptance checks

1. Open the production URL as Viewer and check that save, replace and removal actions are unavailable. Test the 3D models, both firmware simulations and Real Simulation.
2. Open a second ordinary tab on the same URL as Admin. Hide Code Studio for viewers. Check that the Viewer is redirected and that #code-studio cannot reopen it. Restore the section.
3. Try each User account. Edit and save a sketch, replace a wiring document and a Build Guide file, then sign in again to verify persistence. Use a separate test profile for file replacement.
4. Revoke one User's edit permissions. Verify changes are blocked only for that User. Re-enable the permissions.
5. Check a wrong current password is rejected. Change a password, sign out and verify both the old and new passwords. Restore the original password after testing.
6. Test a narrow viewport, keyboard navigation, account switching and a missing URL.

