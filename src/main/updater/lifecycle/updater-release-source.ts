import { app } from 'electron'
import { ORCA_LOCAL_ONLY_BUILD } from '../../../shared/desktop-distribution/local-only-build'

/** Unpackaged and local-only builds have no release feed: checks answer not-available, nothing is fetched. */
export function hasUpdaterReleaseSource(): boolean {
  return app.isPackaged && !ORCA_LOCAL_ONLY_BUILD
}
