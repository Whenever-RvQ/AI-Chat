<template>
    <div class="conversation-list sidebar-content z-31">
        <div class="item border-gray-300 dark:border-gray-700 border-t cursor-pointer " :class="{
            'bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 p-2':conversationStore.selectedId!==item.id,
            'bg-gray-100 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 p-2':conversationStore.selectedId===item.id
        }" v-for="item in items" :key="item.id"> 
            <a @click.prevent="goToConversation(item.id)" class="flex flex-col gap-1">
                <div class="flex justify-between items-center text-sm leading-5 text-gray-500 dark:text-gray-400">
                    <span>{{ item.selectedModel }}</span>
                    <span>{{ dayjs(item.updatedAt).format('YYYY-MM-DD HH:mm:ss') }}</span>
                </div>
                <h2 class="font-semibold leading-6 text-gray-900 dark:text-white truncate">{{ item.title }}</h2>
            </a>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ConversationProps } from '../types';
import { RouterLink } from 'vue-router';
import { useRouter } from 'vue-router';
import { useConversationStore } from '../store/conversation';
import dayjs from 'dayjs';
defineProps<{
    items: ConversationProps[];
}>();
const router = useRouter();
const conversationStore=useConversationStore();
const goToConversation=(id:number)=>{
    router.push(`/conversation/${id}`);
    conversationStore.selectedId=id;
}
</script>