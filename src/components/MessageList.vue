<template>
  <div ref="scrollContainerRef"
    class="message-list w-full max-w-4xl mx-auto px-2 conversation-list h-full overflow-y-auto">
    <div v-for="item in items" :key="item.id" class="message-item mb-4 w-full">
      <div class="message-content flex mt-5" :class="{ 'justify-end': item.type === 'question' }">
        <!-- 问题消息 -->
        <div class="flex flex-col items-end mr-2 max-w-[85%]" v-if="item.type === 'question'">


          <span class="text-xs text-gray-500 dark:text-gray-400 inline-block mb-1">{{ dayjs(item.updatedAt).format('HH:mm:ss')
          }}</span>

          <div class="flex items-start gap-2">
            <!-- 图片预览区域 -->

            <div class="message-question bg-green-600 text-white p-3 rounded-lg max-w-[80%] break-words"
              v-if="item.type === 'question'">
              <div v-if="item.imagePath" class="mb-2 max-w-full">
                <img :src="getImageSrc(item.imagePath)" alt="uploaded image"
                  class="max-w-[200px] max-h-[200px] object-contain rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm" />
              </div>
              <div class="markdown-content" v-html="renderMarkdown(item.content)"></div>
            </div>
            <img :src="item.avatar" alt="avatar" class="w-9 h-9 rounded-full flex-shrink-0" />
          </div>
        </div>
        <!-- 回答消息 -->
        <div class="flex flex-col items-start ml-2 max-w-[85%]" v-else>
          <!-- 图片预览区域 -->
          <div v-if="item.imagePath" class="mb-2 max-w-full">
            <img :src="getImageSrc(item.imagePath)" alt="uploaded image"
              class="max-w-[200px] max-h-[200px] object-contain rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm" />
          </div>
          <span class="text-xs text-gray-500 dark:text-gray-400 block mb-1 ml-11">{{ dayjs(item.updatedAt).format('HH:mm:ss')
          }}</span>
          <div class="flex items-start gap-2">
            <img :src="item.avatar" alt="avatar" class="w-9 h-9 rounded-full flex-shrink-0" />
            <div class="message-answer bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-3 rounded-lg max-w-[80%] break-words"
              v-if="item.type === 'answer' && item.status !== 'loading'">
              <div class="markdown-content" v-html="renderMarkdown(item.content)"></div>
            </div>
            <div class="message-answer bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-3 rounded-lg"
              v-else-if="item.type === 'answer' && item.status === 'loading'">
              <Icon icon="eos-icons:three-dots-loading" width="24" height="24" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div ref="bottomRef"></div>

  </div>
</template>
<script lang="ts" setup>
import { MessageProps } from '../types';
import dayjs from 'dayjs'
import { ref, onMounted, nextTick, watch, reactive } from 'vue';
import { Icon } from '@iconify/vue';
import MarkdownIt from 'markdown-it';
// @ts-ignore
import hljs from 'highlight.js';

const md: any = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return '<pre class="hljs"><code>' +
          hljs.highlight(str, { language: lang }).value +
          '</code></pre>';
      } catch (__) { }
    }

    // 如果没有语法高亮，则使用默认的代码块
    return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>';
  }
});

const props = defineProps<{
  items: MessageProps[];
}>();

const scrollContainerRef = ref<HTMLDivElement>(null);
const bottomRef = ref<HTMLDivElement>(null);

// 创建响应式对象来存储图片的base64数据
const imageMap = reactive(new Map<string, string>());

// 预加载所有图片的base64数据
const loadImageData = async () => {
  for (const item of props.items) {
    if (item.imagePath && !imageMap.has(item.imagePath)) {
      try {
        const base64Image = await window.electronAPI.getImageBase64(item.imagePath);
        imageMap.set(item.imagePath, base64Image);
      } catch (error) {
        console.error('Error loading image:', error);
        // 如果加载失败，存储原始路径
        imageMap.set(item.imagePath, item.imagePath);
      }
    }
  }
};

// 监听props.items的变化并加载新图片
watch(() => props.items, async () => {
  await loadImageData();
}, { immediate: true, deep: true });

// 监听单个项目图片路径变化
watch(() => props.items.map(item => item.imagePath), async () => {
  await loadImageData();
}, { deep: true });

watch(() => props.items.length,
  async (newValue, oldValue) => {
    await nextTick();
    scrollToBottom();
  }
)

watch(() => props.items.map(item => item.content + item.status),
  async (newValue, oldValue) => {
    await nextTick();
    scrollToBottom();
  }
)

const scrollToBottom = () => {
  if (bottomRef.value) {
    bottomRef.value.scrollIntoView({ behavior: 'smooth' });
  }
}

const renderMarkdown = (content: string) => {
  if (!content) return '';
  return md.render(content);
};

// 获取图片src，优先使用预加载的base64数据
const getImageSrc = (imagePath: string) => {
  return imageMap.get(imagePath) || imagePath;
};

</script>

<style scoped>
.markdown-content {
  word-break: break-word;
}

/* 表格样式 */
.markdown-content table {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  background-color: white;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.markdown-content th,
.markdown-content td {
  border-right: 1px solid #d1d5db;
  border-bottom: 1px solid #d1d5db;
  padding: 10px 14px;
  text-align: left;
}

/* 移除最后一列的右边框 */
.markdown-content th:last-child,
.markdown-content td:last-child {
  border-right: none;
}

/* 移除最后一行的下边框 */
.markdown-content tr:last-child td {
  border-bottom: none;
}

.markdown-content th {
  background-color: #f9fafb;
  font-weight: 600;
  color: #111827;
  border-bottom-width: 2px;
}

.markdown-content td {
  background-color: #ffffff;
}

/* 代码块样式 */
.markdown-content pre {
  background-color: #24292e;
  color: #e1e4e8;
  padding: 14px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 10px 0;
  font-size: 0.9em;
  line-height: 1.6;
  border: 1px solid #30363d;
}

/* GitHub Dark主题代码块样式 */
.markdown-content :deep(.hljs) {
  background: #24292e !important;
  color: #e1e4e8 !important;
  padding: 14px !important;
  border-radius: 6px !important;
  overflow-x: auto !important;
  margin: 10px 0 !important;
  font-size: 0.9em !important;
  line-height: 1.6 !important;
  border: 1px solid #30363d !important;
}

/* GitHub Dark主题语法高亮 */
.markdown-content :deep(.hljs-keyword) {
  color: #f97583;
}

.markdown-content :deep(.hljs-built_in) {
  color: #79b8ff;
}

.markdown-content :deep(.hljs-type) {
  color: #79b8ff;
}

.markdown-content :deep(.hljs-literal) {
  color: #79b8ff;
}

.markdown-content :deep(.hljs-number) {
  color: #79b8ff;
}

.markdown-content :deep(.hljs-operator) {
  color: #f97583;
}

.markdown-content :deep(.hljs-punctuation) {
  color: #e1e4e8;
}

.markdown-content :deep(.hljs-property) {
  color: #f97583;
}

.markdown-content :deep(.hljs-regexp) {
  color: #85e89d;
}

.markdown-content :deep(.hljs-string) {
  color: #9ecbff;
}

.markdown-content :deep(.hljs-formula) {
  color: #9ecbff;
}

.markdown-content :deep(.hljs-comment) {
  color: #6a737d;
}

.markdown-content :deep(.hljs-title) {
  color: #b392f0;
}

.markdown-content :deep(.hljs-variable) {
  color: #ffab70;
}

.markdown-content :deep(.hljs-template-variable) {
  color: #ffab70;
}

.markdown-content :deep(.hljs-tag) {
  color: #85e89d;
}

.markdown-content :deep(.hljs-name) {
  color: #f97583;
}

.markdown-content :deep(.hljs-selector-class) {
  color: #b392f0;
}

.markdown-content :deep(.hljs-selector-id) {
  color: #b392f0;
}

.markdown-content :deep(.hljs-selector-attr) {
  color: #f97583;
}

.markdown-content :deep(.hljs-selector-pseudo) {
  color: #f97583;
}

.markdown-content :deep(.hljs-addition) {
  color: #85e89d;
}

.markdown-content :deep(.hljs-deletion) {
  color: #f97583;
}

.markdown-content code {
  background-color: #f1f5f9;
  color: #dc2626;
  padding: 3px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9em;
  border: 1px solid #cbd5e1;
}

/* 行内代码 */
.markdown-content :deep(code) {
  background-color: #f1f5f9;
  color: #dc2626;
  padding: 3px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9em;
  border: 1px solid #cbd5e1;
}

/* 代码块中的代码 */
.markdown-content :deep(pre code) {
  background: transparent;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
  font-size: inherit;
}

/* 引用块样式 */
.markdown-content blockquote {
  border-left: 3px solid #3b82f6;
  padding-left: 16px;
  margin: 8px 0;
  color: #6b7280;
  background-color: #eff6ff;
  border-radius: 0 4px 4px 0;
}

/* 列表样式 */
.markdown-content ul,
.markdown-content ol {
  padding-left: 20px;
  margin: 8px 0;
}

.markdown-content li {
  margin: 4px 0;
}

/* 段落样式 */
.markdown-content p {
  margin: 0 0 0.5em 0;
}

/* 链接样式 */
.markdown-content a {
  color: #3b82f6;
  text-decoration: underline;
}

.markdown-content a:hover {
  color: #2563eb;
}
</style>