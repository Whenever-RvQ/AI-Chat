export interface ConversationProps {
    id:number;
    title:string;
    selectedModel:string;
    createdAt:string;
    updatedAt:string;
    provideId:number;
}

export interface ProvideProps{
    id:number;
    name:string;
    title?:string;
    desc?:string;
    avatar?:string;
    createdAt:string;
    updatedAt:string;
    models:string[];
}

export type MessageStatus = 'loading' | 'streaming' | 'finished';

export interface MessageProps {
    id:number;
    conversationId:number;
    content:string;
    type:'question' | 'answer';
    status?:MessageStatus;
    createdAt:string;
    avatar?:string;
    updatedAt:string;
    imagePath?:string,
}

export interface CreateChatProps{
    messages:{
        role:string,
        content:string;
        imagePath?:string
    }[];
    providerName:string;
    selectedModel:string;
    messageId:number;

}

export interface ConverMessagesProps{
    role:string;
    content:string;
    imagePath?:string
}

export interface UpdatedStreamData{
    messageId:number;
    data:{
        finish_reason:string;
        content:string;
    }
}

export type onUpdatedCallback=(data:UpdatedStreamData)=>void;