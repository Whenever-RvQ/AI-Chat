import {CreateChatProps,onUpdatedCallback} from './types'
export interface IElectronAPI{
    startChat:(data:CreateChatProps)=>void;
    onUpdateMessage:(callback:onUpdatedCallback)=>any;
    saveImageToUserDir:(buffer:ArrayBuffer,filename:string)=>Promise<string>;
    getImageBase64:(imagePath: string)=>Promise<string>;
}

declare global{
    interface Window{
        electronAPI:IElectronAPI; 
    }
}
