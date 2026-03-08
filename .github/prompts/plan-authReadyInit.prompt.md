Plan: Add `authReady` + single auth initializer

Goal

Centralize Firebase auth readiness and initial user data load into a single initializer, then use an `authReady` store to gate routing and UI rendering in the root layout. This prevents flashes of authed UI and reduces duplicated listeners.

Steps (detailed)

1. Add `authReady` to `src/store/user.ts`

- Export `export const authReady = writable(false);` near the other exported stores.
- When the `onAuthStateChanged` callback runs (the first time Firebase calls back), set `authReady.set(true)` so consumers know the auth system has responded.
- Keep `loadingState` for the Firestore data load; `authReady` only indicates initial auth callback arrival.

2. Export a single initializer `initializeAuth()`

- In `src/store/user.ts` expose a function `initializeAuth()` (or alias your existing `initializeUser()` to that name).
- `initializeAuth()` should subscribe `onAuthStateChanged(auth, async (fbUser) => { ... })` and do both: set `user` and load Firestore data for the user (setting `loadingState` around the Firestore read). It should also clear stores on sign out.
- `initializeAuth()` should be safe to call multiple times but intended to be called once at app bootstrap (root layout).

3. Update the root layout `src/routes/+layout.svelte`

- Import `initializeAuth`, `authReady`, and `user` from `src/store/user.ts`.
- Add a one-time effect to call the initializer:

  $effect(() => {
  initializeAuth();
  });

- Replace the current `onAuthStateChanged` based routing logic with a guard that waits for `$authReady`:

  $effect(() => {
    if (!$authReady) return; // wait for first callback
  const path = $page.url.pathname;
    if ($user === null) {
  if (path !== '/login') goto('/login');
  } else if (path === '/login') {
  goto('/');
  }
  });

- Use `$authReady` for the root spinner condition:

  {#if !$authReady}
    <main class="flex min-h-screen items-center justify-center">
      <span class="loading loading-spinner loading-lg"></span>
    </main>
  {:else}
    <main>{@render children?.()}</main>
  {/if}

4. Remove duplicate listeners and callers

- Remove any previous calls to `initializeUser()` in `(Authed)/+layout.svelte` (it should become a pure wrapper). The sole initializer is now the root layout calling `initializeAuth()`.
- Ensure no other modules create separate `onAuthStateChanged` subscriptions that conflict with the single initializer.

Verification steps

- Start the dev server and visit the app:
  - You should see the spinner until Firebase calls back.
  - If signed out, you should be redirected to `/login`.
  - If signed in, the `(Authed)` pages should load and the store should populate with Firestore data (observed by components bound to `$userData`).

- Test sign out: ensure stores clear and routing sends the user to `/login`.
- Test saving ammo: ensure `addOrUpdateAmmo()` updates the store and persists.

Notes and decisions

- `authReady` indicates the auth system has responded; `loadingState` remains useful for Firestore data load progress.
- Using the single initializer avoids duplicated logic and reduces the chance of race conditions or leaks.
- Keep `authReady` `true` after sign out — the routing guard uses it only to avoid flashing UI before the initial auth response. If you prefer, you can reset it to `false` on sign out and rely on it for subsequent behavior.

Next actions (if you want me to implement now)

- Apply the code edits: 1) add `authReady` and `initializeAuth()` in `src/store/user.ts`, 2) update `src/routes/+layout.svelte` to call the initializer and use `$authReady`, 3) remove previous initialization usage in `(Authed)/+layout.svelte`.
- Run linter/test and fix any issues.
