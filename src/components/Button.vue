<template>
    <button :class="[colorClasses, sizeClasses]" :disabled="disabled || innerLoading" class="my-button
    disabled:opacity-50 disabled:pointer-events-none" @click="loadingChange">
        <Icon :icon="iconWithLoading" v-if="iconWithLoading" class="mr-2" />
        <slot></slot>
    </button>
</template>
<script lang="ts" setup>
import { computed, watch } from 'vue';
import { ref } from 'vue';
import { Icon } from '@iconify/vue';
export type ButtonColor = 'green' | 'blue'
export type ButtonSize = 'small' | 'medium' | 'large'
export interface ButtonProps {
    color: ButtonColor
    size: ButtonSize
    plain?: boolean
    disabled?: boolean
    loading?: boolean
    iconName?: string
}

defineOptions({
    name: 'MyButton'
})

const props = withDefaults(defineProps<ButtonProps>(), {
    color: 'green',
    size: 'medium',
    plain: false,
    disabled: false,
    loading: false,
})

const innerLoading=ref<boolean>(props.loading??false);

const emit=defineEmits<{
    (e: 'click'): void
    (e: 'update:loading', value: boolean): void
}>()

watch(()=>props.loading, (newVal, oldVal) => {
    if(newVal !== oldVal){
        innerLoading.value=newVal;
    }
    
},{immediate: true})

const loadingChange = () => {
    if(innerLoading.value){
        return 
    }
    innerLoading.value=true;
    emit('click');
}

const colorVariant: Record<ButtonColor, any> = {
    green: {
        plain: `bg-green-700 text-gray-50 p-2 rounded border border-green-300 hover:bg-green-800 shadow-sm 
                inline-flex items-center justify-center`,
        normal: `bg-blue-700 text-white p-2 rounded hover:bg-blue-800 shadow-sm 
                inline-flex items-center justify-center`
    },
    blue: {
        plain: `bg-blue-700 text-gray-50 p-2 rounded border border-blue-300 hover:bg-blue-800 shadow-sm 
                inline-flex items-center justify-center`,
        normal: `bg-blue-700 text-white p-2 rounded hover:bg-blue-800 shadow-sm 
                inline-flex items-center justify-center`
    }
}

// 修复计算属性访问
const colorClasses = computed(() => {
    return colorVariant[props.color][props.plain ? 'plain' : 'normal'];
})

const sizeClasses = computed(() => {
    if (props.size === 'small') {
        return 'h-[32px] py-[8px] px-[15px] text-sm rounded-[4px] w-[150px]'
    } else if (props.size === 'medium') {
        return 'h-[40px] py-[10px] px-[20px] text-base rounded-[6px] w-[150px]'
    } else if (props.size === 'large') {
        return 'h-[48px] py-[12px] px-[24px] text-lg rounded-[8px] w-[150px]'
    }
})

const iconWithLoading = computed(() => {
    if(innerLoading.value){
        return 'line-md:loading-loop'
    }else{
        return props.iconName
    }
    
})
</script>