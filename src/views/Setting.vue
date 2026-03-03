<template>
  <div class="settings-container p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold mb-6 text-gray-800 dark:text-white">设置</h1>
    
    <!-- 外观设置 -->
    <div class="setting-section mb-8">
      <h2 class="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">外观</h2>
      
      <!-- 夜间模式切换 -->
      <div class="setting-item mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
        <div class="flex justify-between items-center">
          <div>
            <h3 class="font-medium text-gray-800 dark:text-gray-100">夜间模式</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">切换深色/浅色主题</p>
          </div>
          <button 
            @click="toggleDarkMode"
            class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
            :class="settingStore.getIsDarkMode ? 'bg-blue-600' : 'bg-gray-300'"
          >
            <span 
              class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
              :class="settingStore.getIsDarkMode ? 'translate-x-6' : 'translate-x-1'"
            />
          </button>
        </div>
      </div>
      
      <!-- 字体大小设置 -->
      <div class="setting-item mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
        <div class="flex flex-col">
          <div class="mb-2">
            <h3 class="font-medium text-gray-800 dark:text-gray-100">字体大小</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">调整全局字体大小</p>
          </div>
          <div class="flex items-center space-x-4">
            <button 
              @click="decreaseFontSize"
              class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              :disabled="settingStore.getCurrentFontSize <= minFontSize"
            >
              A-
            </button>
            <span class="text-gray-700 dark:text-gray-300">{{ settingStore.getCurrentFontSize }}px</span>
            <button 
              @click="increaseFontSize"
              class="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              :disabled="settingStore.getCurrentFontSize >= maxFontSize"
            >
              A+
            </button>
            <div class="ml-4 flex-1 max-w-xs">
              <input 
                type="range" 
                min="12" 
                max="24" 
                v-model.number="currentFontSize" 
                class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 语言设置 -->
    <div class="setting-section mb-8">
      <h2 class="text-xl font-semibold mb-4 text-gray-700 dark:text-gray-200">语言</h2>
      
      <div class="setting-item mb-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
        <div class="flex flex-col">
          <div class="mb-2">
            <h3 class="font-medium text-gray-800 dark:text-gray-100">界面语言</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">选择应用显示的语言</p>
          </div>
          <select 
            v-model="selectedLanguage"
            class="px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="zh-CN">简体中文</option>
            <option value="en-US">English</option>
            <option value="ja-JP">日本語</option>
          </select>
        </div>
      </div>
    </div>
    
    <!-- 重置按钮 -->
    <div class="setting-section flex justify-end">
      <button 
        @click="resetSettings"
        class="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
      >
        重置所有设置
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useSettingStore } from '../store/setting';

const settingStore = useSettingStore();

const minFontSize = 12;
const maxFontSize = 24;

// 使用计算属性来绑定字体大小，确保双向绑定有效
const currentFontSize = computed({
  get: () => settingStore.getCurrentFontSize,
  set: (value: number) => {
    settingStore.setFontSize(value);
  }
});

// 语言选择
const selectedLanguage = computed({
  get: () => settingStore.getLanguage,
  set: (value: string) => {
    settingStore.setLanguage(value);
  }
});

onMounted(() => {
  // 初始化设置
  settingStore.initializeSettings();
});

// 切换夜间模式
const toggleDarkMode = () => {
  settingStore.toggleDarkMode();
};

// 增加字体大小
const increaseFontSize = () => {
  settingStore.increaseFontSize();
};

// 减少字体大小
const decreaseFontSize = () => {
  settingStore.decreaseFontSize();
};

// 重置所有设置
const resetSettings = () => {
  settingStore.resetSettings();
};
</script>

<style scoped>
.settings-container {
  min-height: calc(100vh - 80px);
}

.setting-item {
  border: 1px solid #e5e7eb;
  transition: border-color 0.2s ease;
}

.dark .setting-item {
  border-color: #374151;
}

input[type="range"]::-webkit-slider-thumb {
  appearance: none;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
}

input[type="range"]::-moz-range-thumb {
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #3b82f6;
  cursor: pointer;
  border: none;
}
</style>