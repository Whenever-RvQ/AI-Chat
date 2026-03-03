<template>
    <div class="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 font-sans">
        <!-- 侧边栏 -->
        <div class="w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col shadow-lg">
            <div class="p-5 border-b border-gray-100 dark:border-gray-700">
                <h1 class="text-2xl font-bold text-gray-800 dark:text-white flex items-center">
                    <span class="bg-gradient-to-r from-green-500 to-blue-500 text-transparent bg-clip-text">AI Chat</span>
                </h1>
            </div>
            
            <div class="flex-1 overflow-y-auto p-3">
                <ConversationList :items="items" />
            </div>
            
            <div class="p-4 border-t border-gray-100 dark:border-gray-700 grid grid-cols-2 gap-3">
                <RouterLink to="/">
                    <button class="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg">
                        <Icon icon="radix-icons:chat-bubble" width="18" height="18"></Icon>
                        <span class="font-medium wrap text-white">NewChat</span>
                    </button>
                </RouterLink>
                
                <RouterLink to="/setting">
                    <button class="w-full py-3 px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-300 flex items-center justify-center space-x-2 border border-gray-200 dark:border-gray-600">
                        <Icon icon="radix-icons:gear" width="18" height="18"></Icon>
                        <span class="font-medium">Settings</span>
                    </button>
                </RouterLink>
            </div>
        </div>
        
        <!-- 主内容区 -->
        <div class="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
            <div class="flex-1 overflow-hidden">
                <KeepAlive include="Conversation">
                    <RouterView class="h-full" />
                </KeepAlive>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ref ,onMounted,computed, KeepAlive} from 'vue';
import { Icon } from '@iconify/vue';
import ConversationList from './components/ConversationList.vue';
import Home from './views/Home.vue';
import {provides,conversations} from './testData';
import { useConversationStore } from './store/conversation';
import { useSettingStore } from './store/setting';
import { ConversationProps, ProvideProps } from './types';
import { db,initProviders } from './db';

const conversationStore=useConversationStore()
const settingStore = useSettingStore();
const items=computed(()=>
    conversationStore.items
)
onMounted(async () => {
    // 初始化设置
    settingStore.initializeSettings();
    
    await initProviders()
    await conversationStore.fetchConversations()
})


console.log('Vue is working!'); 
</script>

<style>
/* 自定义滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c5c5c5;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 特定区域的滚动条样式 */
.conversation-list::-webkit-scrollbar,
.sidebar-content::-webkit-scrollbar {
  width: 6px;
}

.conversation-list::-webkit-scrollbar-thumb,
.sidebar-content::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 3px;
}

.conversation-list::-webkit-scrollbar-thumb:hover,
.sidebar-content::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}
</style>