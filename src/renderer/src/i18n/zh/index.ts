import type { Dictionary } from '@/lib/i18n'
import { ai } from './ai'
import { app } from './app'
import { common } from './common'
import { panels } from './panels'
import { terminal } from './terminal'
import { serverStatus } from './server-status'
import { tree } from './tree'
import { update } from './update'
import { workspace } from './workspace'

/** 简体中文词典：键为土耳其语源文案，值为简体中文译文。按领域拆分到不同文件存放。 */
export const ZH: Dictionary = {
  ...common,
  ...workspace,
  ...tree,
  ...panels,
  ...terminal,
  ...app,
  ...ai,
  ...update,
  ...serverStatus
}
