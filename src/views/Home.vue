<template>
    <div class="h-full flex flex-col bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <div class="flex-1 flex flex-col">
            <div class="flex-1 flex items-center justify-center px-4">
                <div class="max-w-2xl w-full text-center space-y-8">
                    <div class="space-y-4">
                        <h1 class="text-4xl font-bold text-gray-800 dark:text-white">Welcome to AI Chat</h1>
                        <p class="text-gray-600 dark:text-gray-300 text-lg">Choose a model and start your conversation</p>
                    </div>

                    <ProvideSelect :items="providers" v-model="currentProvider" class="max-w-lg mx-auto" />
                </div>
            </div>

            <div class="p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <div class="max-w-2xl mx-auto">
                    <MessageInput v-model="message" @create="onMessageCreate" 
                        @update:modelValue="handleMessageSent" :disabled="currentProvider == ''"
                        placeholder="Type your message here..." />
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router'
import { useConversationStore } from '../store/conversation';
import { Icon } from '@iconify/vue';
import ProvideSelect from '../components/ProvideSelect.vue';
import MessageInput from '../components/MessageInput.vue';
import { db, initProviders } from '../db';
import { ConversationProps, ProvideProps } from '../types';

defineOptions({
    name: 'Home'
});

const router = useRouter()
const conversationStore = useConversationStore()
const currentProvider = ref('');
const message = ref<string>();
let messageList = ref<string[]>([]);

const handleMessageSent = (sentMessage: string) => {
    if (sentMessage?.trim()) {
        messageList.value.push(sentMessage);
    }
}

const providers = ref<ProvideProps[]>([])
onMounted(async () => {
    providers.value = await db.providers.toArray()
})

const modelInfo = computed(() => {
    const [provideId, selectedModel] = currentProvider.value.split('/')
    return {
        provideId: parseInt(provideId),
        selectedModel
    }
})

const onMessageCreate = async (messageText: string, file?: File) => {
    await createConversation(messageText, file);
};

const createConversation = async (question: string, file?: File) => {
    const { provideId, selectedModel } = modelInfo.value
    const currentDate = new Date().toISOString()
    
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
    
    const conversationId = await conversationStore.createConversation({
        title: question,
        createdAt: currentDate,
        updatedAt: currentDate,
        provideId,
        selectedModel
    })
    
    const newMessageId = await db.messages.add({
        conversationId,
        content: question,
        type: 'question',
        avatar: '/avatar.jpg',
        createdAt: currentDate,
        updatedAt: currentDate,
        ...(copiedImagePath && { imagePath: copiedImagePath })
    })
    
    router.push(`/conversation/${conversationId}?init=${newMessageId}`)
}
</script>