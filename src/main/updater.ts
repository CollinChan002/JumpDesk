import { app, type BrowserWindow } from 'electron'
import { IPC } from '@shared/api'
import type { UpdateState } from '@shared/update'

let target: BrowserWindow | null = null

const state: UpdateState = {
  currentVersion: app.getVersion(),
  installer: null,
  status: 'idle',
  autoCheck: false
}

function publish(): void {
  if (target && !target.isDestroyed()) target.webContents.send(IPC.updateState, state)
}

export async function checkForUpdates(): Promise<UpdateState> {
  return state
}

export async function downloadUpdate(): Promise<UpdateState> {
  return state
}

export function installUpdate(): void {}

export function setAutoCheck(_enabled: boolean): UpdateState {
  publish()
  return state
}

export const updateState = (): UpdateState => state

export function checkOnReopen(): void {}

export function initUpdater(win: BrowserWindow): void {
  target = win
  publish()
}
