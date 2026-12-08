MEMORA PHASE 3 — DEVELOPMENT UPDATE
Back up src and backend/app first. Extract this ZIP into D:\Memora, merging folders and replacing matching files. No .env or dependencies are included.
Stop backend, activate venv in backend, run python -m app.create_tables, then python -m uvicorn app.main:app --reload. Start frontend with npm run dev in project root.
Sign in, open Dashboard, complete each activity and return to dashboard. Check saved status, sign out/in and verify persistence. Test with another account.
Guest Leitner/Blurting data remains in browser storage and is not imported. Account snapshots use last-write-wins; avoid simultaneous tabs/devices. Keep page open until saved; retry failed saves in Dashboard. Tokens expire after 30 minutes; sign in again after expiry (unsaved changes may be lost). Scores are client-reported and not suitable for competitive rankings. Streaks use local calendar dates. No live database/browser test was performed.
