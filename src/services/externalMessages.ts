import { InstanceType } from 'src/types'
import { IPC, Logs } from './_services'
import { getSidebarTabs } from './tabs.bg.actions'

const handleCommand = async (windowId: number, messageName: string) => {
  const sidebarConnection = IPC.getConnection(InstanceType.sidebar, windowId)

  if (sidebarConnection) {
    const result = await IPC.sidebar(windowId, 'onCmd', messageName, true)
  } else {
    Logs.warn('Tabs.updateBgTabsTreeData: No connected sidebar:', windowId)
  }
}

const setupExternalMessageListener = () => {
  browser.runtime.onMessageExternal.addListener(async (message, sender) => {
    const windowId = message.windowId ?? sender.tab?.windowId

    switch (message.type) {
      case 'command':
        handleCommand(windowId, message.name)
        return

      default:
        throw new Error(`Unknown message type: ${message.type}`)
    }
  })
}

export const ExternalMessages = {
  setupExternalMessageListener,
}
