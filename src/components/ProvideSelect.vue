<template>
    <div class="provide-select w-full max-w-lg mx-auto">
        <SelectRoot v-model="currentModal">
            <SelectTrigger
                class="inline-flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-medium leading-none h-12 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 shadow-sm hover:border-gray-400 dark:hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                aria-label="Select model">
                <div class="flex items-center">
                    <Icon icon="radix-icons:mixer-horizontal" class="h-5 w-5 mr-2 text-gray-500 dark:text-gray-400" />
                    <SelectValue placeholder="Select a model..." class="text-gray-700 dark:text-gray-300" />
                </div>
                <Icon icon="radix-icons:chevron-down" class="h-5 w-5 text-gray-500 dark:text-gray-400" />
            </SelectTrigger>

            <SelectPortal>
                <SelectContent
                    class="min-w-[280px] bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden will-change-[opacity,transform] data-[side=top]:animate-slideDownAndFade data-[side=right]:animate-slideLeftAndFade data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade z-[100] max-h-[320px]"
                    :side-offset="5">
                    <SelectScrollUpButton
                        class="flex items-center justify-center h-8 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-default">
                        <Icon icon="radix-icons:chevron-up" />
                    </SelectScrollUpButton>

                    <SelectViewport class="p-1 max-h-[280px] overflow-y-auto">
                        <div v-for="provide in items" :key="provide.id" class="mb-2 last:mb-0">
                            <SelectLabel
                                class="flex items-center px-3 py-2 text-sm text-gray-500 dark:text-gray-400 font-semibold">
                                <img :src="provide.avatar" :alt="provide.name" class="w-6 h-6 mr-2 rounded-full" />
                                {{ provide.name }}
                            </SelectLabel>
                            <SelectGroup class="mt-1">
                                <SelectItem 
                                    v-for="(model, index) in provide.models" 
                                    :key="index" 
                                    :value="`${provide.id}/${model}`" 
                                    class="outline-none rounded-lg flex items-center h-10 px-3 text-gray-700 dark:text-gray-300 cursor-pointer transition-colors duration-150
                                        data-[highlighted]:bg-green-50 dark:data-[highlighted]:bg-gray-700 data-[highlighted]:text-green-700 dark:data-[highlighted]:text-green-400 data-[highlighted]:font-medium">
                                    <SelectItemIndicator class="absolute left-2 w-6 inline-flex items-center justify-center">
                                        <Icon icon="radix-icons:check" class="w-4 h-4 text-green-600" />
                                    </SelectItemIndicator>
                                    <SelectItemText class="ml-6">{{ model }}</SelectItemText>
                                </SelectItem>
                            </SelectGroup>
                            <SelectSeparator class="h-px bg-gray-200 dark:bg-gray-700 my-2" />
                        </div>
                    </SelectViewport>

                    <SelectScrollDownButton
                        class="flex items-center justify-center h-8 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-default">
                        <Icon icon="radix-icons:chevron-down" />
                    </SelectScrollDownButton>
                </SelectContent>
            </SelectPortal>
        </SelectRoot>
    </div>
</template>
<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import { ref } from 'vue'
import {
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectItemIndicator,
    SelectItemText,
    SelectLabel,
    SelectPortal,
    SelectRoot,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    SelectViewport,
} from 'radix-vue'
import { ProvideProps } from '../types'
defineProps<{
    items: ProvideProps[]
}>()
const currentModal = defineModel<string>();
</script>