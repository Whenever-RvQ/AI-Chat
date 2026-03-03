<template>
    <div
        class="flex flex-col h-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-green-500 focus-within:border-green-500 transition-all duration-200">
        <div v-if="imagePreview" class="mx-4 mt-3 relative flex items-center">
            <img :src="imagePreview" alt="Preview" class="w-12 h-12 rounded-md object-cover border border-gray-200 dark:border-gray-700">
            <button @click="removeImage" class="ml-2 text-gray-500 dark:text-gray-400 hover:text-red-500">
                <Icon icon="mdi:close" width="16" height="16" />
            </button>
        </div>
        <div class="flex items-center w-full p-2">
            <input type="file" accept="image/*" class="hidden" ref="fileInput" @change="handleImageUpload">
            <Icon icon="radix-icons:image" width="24" height="24" :class="[
                'ml-2', 'mr-2', disabled ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed' : 'text-gray-600 dark:text-gray-300 hover:text-green-500 cursor-pointer'
            ]" @click="triggerFileInput" />
            <input type="text"
                class="flex-grow h-12 px-3 py-2 focus:outline-none text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg border border-gray-200 dark:border-gray-600 focus:border-green-300 focus:ring-1 focus:ring-green-300 bg-white dark:bg-gray-700"
                :placeholder="'Type your message...'" v-model="message" lazy :disabled="disabled">
            <button @click="onCreate" :disabled="disabled || (!message?.trim() && !imagePreview)"
                class="h-12 ml-2 px-5 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium hover:from-green-600 hover:to-emerald-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm">
                <span>Send</span>
            </button>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue';
import { Icon } from '@iconify/vue'

const props = defineProps<{
    modelValue: string;
    disabled?: boolean;
}>();

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'create', value: string, file?: File): void; // 修改：传递File对象而不是文件名
}>();

const fileInput = ref<HTMLInputElement | null>(null);
const imagePreview = ref('');
let selectedFile: File | null = null; // 修改变量名

const triggerFileInput = () => {
    if (!props.disabled) {
        fileInput.value?.click();
    }
}

const removeImage = () => {
    imagePreview.value = '';
    selectedFile = null;
    // 如果有文件输入框的引用，重置它
    if (fileInput.value) {
        fileInput.value.value = '';
    }
};

const handleImageUpload = (e: Event) => {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files?.length > 0) {
        selectedFile = target.files[0]; // 保存原始File对象
        
        // 使用FileReader创建预览
        const reader = new FileReader();
        reader.readAsDataURL(selectedFile);
        reader.onload = (e) => {
            imagePreview.value = e.target?.result as string;
        }
    }
}

const message = ref(props.modelValue);
//监听父组件传递modelValue的变化，更新本地message
watch(() => props.modelValue, (newValue) => {
    message.value = newValue;
})

const onCreate = () => {
    if (!message.value?.trim() && !imagePreview.value) {
        alert('请输入消息或选择图片');
        return;
    }
    //发送消息到父组件
    emit('update:modelValue', message.value);
    emit('create', message.value, selectedFile); // 修改：传递File对象
    //清空本地message和图片
    message.value = '';
    emit('update:modelValue', '');
    removeImage(); // 清空图片选择
}
</script>