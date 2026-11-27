import { app } from 'electron'
import { ORCA_LOCAL_ONLY_BUILD } from '../../../shared/desktop-distribution/local-only-build'

/** Dev, e2e and local-only runs must not reach the network unasked. */
export const pluginFetchesAllowed = (): boolean => app.isPackaged && !ORCA_LOCAL_ONLY_BUILD

/** Local-only builds fetch the official catalog only when the marketplace is opened. */
export const pluginSeedAllowed = (): boolean => !ORCA_LOCAL_ONLY_BUILD
