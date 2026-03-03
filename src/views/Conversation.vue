<template>
    <div class="conversation-container h-full flex flex-col bg-white dark:bg-gray-900">
        <div class="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-6 py-4 flex items-center justify-between shadow-sm">
            <div class="flex items-center space-x-4">
                <RouterLink to="/">
                    <div class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-200">
                        <Icon icon="material-symbols:arrow-back-ios-new" class="w-5 h-5 text-gray-600 dark:text-gray-300" />
                    </div>
                </RouterLink>
                <div class="min-w-0">
                    <h2 class="font-semibold text-gray-800 dark:text-white truncate">{{ conversation?.title || 'Conversation' }}</h2>
                    <p class="text-xs text-gray-500 dark:text-gray-400">
                        {{ dayjs(conversation?.updatedAt || Date.now()).format('MMM DD, YYYY HH:mm') }}
                    </p>
                </div>
            </div>
        </div>

        <div class="flex-1 overflow-hidden flex flex-col">
            <div class="flex-1 overflow-y-auto p-6 bg-gradient-to-b from-gray-50/20 to-white dark:from-gray-900/20 dark:to-gray-900">
                <MessageList :items="filteredMessages" />
            </div>

            <div class="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div class="max-w-4xl mx-auto">
                    <MessageInput v-model="message" @update:modelValue="handleMessageSent" @create="sendNewMessage"
                        :disabled="messageStore.isMessageLoading" class="w-full" placeholder="Type your message..." />
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { onActivated, onDeactivated } from 'vue';

defineOptions({
    name: 'Conversation'
});
import { onMounted, ref, watch, computed } from 'vue';
import { useRoute } from 'vue-router';
import MessageInput from '../components/MessageInput.vue';
import dayjs from 'dayjs'
import MessageList from '../components/MessageList.vue';
import { useConversationStore } from '../store/conversation';
import { useMessageStore } from '../store/message';
import { MessageProps, ConversationProps, MessageStatus } from '../types';
import { messages, conversations } from '../testData';
import { Icon } from '@iconify/vue';
import { db } from '../db';
import { RouterLink } from 'vue-router';
import MyButton from '../components/Button.vue'
import { finished } from 'node:stream';


const route = useRoute();
let conversationId = ref(parseInt(route.params.id as string));

const message = ref<string>();
const conversationStore = useConversationStore()
const messageStore = useMessageStore()
const conversation = computed(() => {
    return conversationStore.getConversationById(conversationId.value)
})
const filteredMessages = computed(() => {
    return messageStore.items
})
const sentMessages = computed(() => {
    return filteredMessages.value.filter((item) => item.status !== 'loading').map((message) => {
        return {
            role: message.type === 'question' ? 'user' : 'assistant',
            content: message.content,
            ...(message.imagePath ? { imagePath: message.imagePath } : {})

        }
    })
})
const isLoading = ref<boolean>(false);
const initMessageId = parseInt(route.query.init as string)
let lastQuestion = computed(() => {
    return messageStore.getLastQuestion(conversationId.value)
})
const isProduction = typeof process !== 'undefined' && process.env.NODE_ENV === 'production';

const sendNewMessage = async (question: string, file?: File) => {
    if (question) {
        let copiedImagePath: string | undefined

        if (file) {
            try {
                // 直接使用ArrayBuffer
                const arrayBuffer = await file.arrayBuffer();

                // 保存文件到用户目录
                copiedImagePath = await window.electronAPI.saveImageToUserDir(arrayBuffer, file.name);
                console.log('Image saved to:', copiedImagePath);
            } catch (err) {
                console.error('Error saving image:', err);
            }
        }

        await messageStore.createMessage({
            conversationId: conversationId.value,
            type: 'question',
            content: question,
            avatar: isProduction ? 'dist/image.png' : '../assets/images/image.png',
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            ...(copiedImagePath&& {imagePath:copiedImagePath})
        })
        message.value = ''
        await createInitialMessage()
    }
}

const createInitialMessage = async () => {
    const createdData: Omit<MessageProps, 'id'> = {
        conversationId: conversationId.value,
        type: 'answer',
        content: '',
        avatar: isProduction ? 'dist/avatar.jpg' : '../assets/images/avatar.jpg',
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        status: 'loading'
    }

    const newMessageId = await messageStore.createMessage(createdData)
    if (conversation.value) {
        const provider = await db.providers.where({ id: conversation.value.provideId }).first()
        if (provider) {
            await window.electronAPI.startChat({
                // content:lastQuestion.value?.content || '',
                messages: sentMessages.value,
                providerName: provider.name,
                selectedModel: conversation.value.selectedModel,
                messageId: newMessageId
            })
        }
    }

}

watch(() => route.params.id, async (newId: string) => {
    conversationId.value = parseInt(newId as string);
    await messageStore.fetchMessagesByConversationId(conversationId.value)
})

const handleButtonClick = () => {
    isLoading.value = true;
}

let messageList = ref<string[]>([]);
const handleMessageSent = (sentMessage: string) => {
    if (sentMessage?.trim()) {
        messageList.value.push(sentMessage);
        console.log('Message sent:', sentMessage);
    }
}



onMounted(async () => {
    await messageStore.fetchMessagesByConversationId(conversationId.value)
    if (initMessageId) {
        await createInitialMessage()
    }
    let streamContent:string=''
    window.electronAPI.onUpdateMessage(async (streamData) => {
        const {messageId,data}=streamData
        streamContent+=data.content
        const updatedData={
            content:streamContent,
            status:data.finish_reason==='stop'?'finished':'streaming' as MessageStatus,
            updatedAt:new Date().toISOString()
        }
        if (
          data.finish_reason === "百度大模型累充100才能用，穷学生用不起o(╥﹏╥)o"
        ) {
          updatedData.status = "loading";
        }
        await messageStore.updateMessage(messageId,updatedData)
        if(data.finish_reason==='stop'){
            streamContent=''
        }
    })
})


</script>