import { ConverMessagesProps } from "./types";
import fs from 'fs/promises'
import {lookup} from 'mime-types'
export async function convertMessages(messages:ConverMessagesProps[]){
    console.log('messages',messages)
    const convertedMessages:any[] = [];
    
    // 使用 Promise.all 来等待所有的异步操作完成
    const promises = messages.map(async (message) => {
        let convertedContent: string | any[];
        if(message.imagePath){
            const imageBuffer = await fs.readFile(message.imagePath);
            const base64Image = imageBuffer.toString('base64');
            const mimeType = lookup(message.imagePath) || 'image/jpeg';
            convertedContent = [
                {
                    type: 'text',
                    text: message.content || ""
                },
                {
                    type: 'image_url',
                    image_url: {
                        url: `data:${mimeType};base64,${base64Image}`,
                    }
                }
            ];
        } else {
            convertedContent = message.content;
        }
        
        const { imagePath, ...rest } = message;
        return {
            ...rest,
            content: convertedContent
        };
    });
    
    // 等待所有异步操作完成并将结果推送到数组中
    const processedMessages = await Promise.all(promises);
    convertedMessages.push(...processedMessages);
    
    return convertedMessages;
}