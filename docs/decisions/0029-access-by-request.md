# ADR 0029: Access by request

Status: accepted by owner, 2026-12-31. Supersedes ADR 0021's open public demo
as the deployed default.

- The owner wants about 100 users, mostly coaches, each approved by hand.
- The homepage closes with a contact section that opens an email to
  `CONTACT_EMAIL`. The address is set at deploy time and is not in Git.
- `scripts/deploy-demo.ps1` now defaults `DEMO_MODE` to `off`, so signing in
  grants no team or player access. `-Demo on -DemoTeamId <id>` reopens the demo.
- Not covered: while the marketplace flag is on, any signed-in adult can still
  use the `/coaching` pilot. Turn that flag off on web and API to close it.
- The public homepage says "Request access" instead of "Sign in". Only local dev
  and Vercel previews show the sign-in links; the phone app goes from `/` to
  `/auth/sign-in`. Hiding the button is not access control: `/auth/sign-in`
  stays reachable, and team membership and Supabase's sign-up setting decide
  access.
- The limit of 100 is the owner's approval, not a counter in code.
- Accounts that already joined the demo team keep that membership until removed.
