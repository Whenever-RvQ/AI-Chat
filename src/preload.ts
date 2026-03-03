// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import {ipcRenderer,contextBridge} from 'electron'
import {CreateChatProps,onUpdatedCallback,UpdatedStreamData} from './types'

contextBridge.exposeInMainWorld('electronAPI',{
    startChat:(data:CreateChatProps)=>ipcRenderer.send('start-chat',data),
    onUpdateMessage:(callback:onUpdatedCallback)=>ipcRenderer.on('update-message',(_event,data:UpdatedStreamData)=>{ 
        callback(data)
    }),
    saveImageToUserDir:(source: string | ArrayBuffer, filename?: string)=>ipcRenderer.invoke('save-image-to-user-dir',source,filename),
    getImageBase64:(imagePath: string)=>ipcRenderer.invoke('get-image-base64',imagePath),
})