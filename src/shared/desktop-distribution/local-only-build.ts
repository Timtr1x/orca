// Every local-only branch point imports this, so `grep ORCA_LOCAL_ONLY_BUILD` finds them all.

/** Substituted by electron.vite.config.ts; absent (off) in tests, the CLI, orcad and the web client. */
declare const ORCA_LOCAL_ONLY: boolean | undefined

/** Build-time: no inbound network listener, no Orca cloud, no background update or catalog fetches. SSH hosts still work. */
export const ORCA_LOCAL_ONLY_BUILD: boolean =
  // oxlint-disable-next-line unicorn/no-typeof-undefined -- undeclared outside electron-vite builds; a bare read throws.
  typeof ORCA_LOCAL_ONLY !== 'undefined' && ORCA_LOCAL_ONLY === true
