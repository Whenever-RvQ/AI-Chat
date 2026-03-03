import Dexie,{type EntityTable} from 'dexie'
import { provides } from './testData'
import { ProvideProps, ConversationProps, MessageProps } from './types'

export const db = new Dexie('vchatDataBase') as Dexie & {
    providers:EntityTable<ProvideProps, 'id'>;
    conversations:EntityTable<ConversationProps, 'id'>;
    messages:EntityTable<MessageProps, 'id'>;
}

db.version(1).stores({
    providers:'++id,name',
    conversations:'++id,providerId',
    messages:'++id,conversationId',
})

export const initProviders=async ()=>{
    const count =await db.providers.count()
    if(count===0){
        db.providers.bulkAdd(provides)
    }
}