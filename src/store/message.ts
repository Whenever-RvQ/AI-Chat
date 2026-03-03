import { defineStore } from "pinia";
import { db } from "../db";
import { MessageProps, MessageStatus, UpdatedStreamData } from "../types";

export interface MessageStore {
  items: MessageProps[];
}

export const useMessageStore = defineStore("message", {
  state: (): MessageStore => ({
    items: [],
  }),
  actions: {
    async fetchMessagesByConversationId(conversationId: number) {
      const items = await db.messages.where({ conversationId }).toArray();
      // 使用 $patch 确保响应式更新
      this.$patch({ items });
    },
    async createMessage(createdData: Omit<MessageProps, "id">) {
      const newMid = await db.messages.add(createdData);
      const newMessage = {
        ...createdData,
        id: newMid,
      };
      // 使用 $patch 确保响应式更新
      this.$patch({ items: [...this.items, newMessage] });
      return newMid;
    },
    async updateMessage(messageId: number, updatedData: Partial<MessageProps>) {
      await db.messages.update(messageId, updatedData);
      const index = this.items.findIndex(
        (item) => item.id === messageId,
      );
      if (index !== -1) {
        const updatedItems = [...this.items];
        updatedItems[index] = {
          ...updatedItems[index],
          ...updatedData,
        };
        // 使用 $patch 确保响应式更新
        this.$patch({ items: updatedItems });
      }
    }
  },
  getters: {
    getMessagesByConversationId: (state) => {
      return (conversationId: number) => {
        return state.items.filter(
          (item) => item.conversationId === conversationId,
        );
      };
    },
    getLastQuestion: (state) => {
      return (conversationId: number) => {
        const messages = state.items.findLast(
          (item) =>
            item.type === "question" && item.conversationId === conversationId,
        );
        return messages || null;
      };
    },
    isMessageLoading: (state) => {
      return state.items.some((item) => item.status === "loading" || item.status === "streaming");
    }
  },
});