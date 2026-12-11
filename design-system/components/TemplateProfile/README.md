**Profile and settings template:** the You tab, settings, devices and sign out.

### You

- `ProfileHeader`, this week's activity as a `StatRow`, then `ListSection`s:
- My courses, Downloads, Certificates, Purchases and receipts; Settings, Help and support.
- **Sign out** as a danger text button at the bottom, with the app version under it.

### Settings

`ListSection`s with the current value on the right (`ListRow detail`):

- Appearance: Light / Dark / Auto, Language, Text size.
- Videos: Download quality, Wi-Fi only, Play the next lesson.
- Tests: Question palette (Exam style or still.).
- Account: Notifications, Signed-in devices.

### Devices

States the institute's limit ("Apex Academy allows 2 devices per account") and how to free a slot. The current phone is tagged; other devices can be signed out.

### Sign out

A `Dialog` that says what is removed (downloads on this phone) and what is kept (progress, notes, purchases).

### Rules

- Text size follows the phone's setting by default. The app's own setting can only make text larger.
- Sign out and Delete account are never further away than Help and support.
