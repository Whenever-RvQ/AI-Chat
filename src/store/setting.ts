import { defineStore } from 'pinia';

export interface SettingState {
  isDarkMode: boolean;
  fontSize: number;
  language: string;
}

export const useSettingStore = defineStore('setting', {
  state: (): SettingState => ({
    isDarkMode: false,
    fontSize: 16,
    language: 'zh-CN',
  }),

  actions: {
    initializeSettings() {
      // 从 localStorage 加载设置
      const settingsStr = localStorage.getItem('app-settings');
      if (settingsStr) {
        try {
          const settings = JSON.parse(settingsStr);
          
          this.isDarkMode = settings.isDarkMode ?? false;
          this.fontSize = settings.fontSize ?? 16;
          this.language = settings.language ?? 'zh-CN';
          
          // 应用设置
          this.applySettings();
        } catch (e) {
          console.error('加载设置失败:', e);
        }
      } else {
        // 如果没有保存的设置，应用默认值
        this.applySettings();
      }
    },
    
    toggleDarkMode() {
      this.isDarkMode = !this.isDarkMode;
      this.applySettings();
      this.saveSettings();
    },
    
    setFontSize(fontSize: number) {
      this.fontSize = fontSize;
      this.applySettings();
      this.saveSettings();
    },
    
    increaseFontSize() {
      if (this.fontSize < 24) {
        this.fontSize += 1;
        this.applySettings();
        this.saveSettings();
      }
    },
    
    decreaseFontSize() {
      if (this.fontSize > 12) {
        this.fontSize -= 1;
        this.applySettings();
        this.saveSettings();
      }
    },
    
    setLanguage(language: string) {
      this.language = language;
      this.saveSettings();
    },
    
    saveSettings() {
      const settings = {
        isDarkMode: this.isDarkMode,
        fontSize: this.fontSize,
        language: this.language
      };
      localStorage.setItem('app-settings', JSON.stringify(settings));
    },
    
    applySettings() {
      // 应用夜间模式
      if (this.isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      // 应用字体大小
      document.documentElement.style.fontSize = `${this.fontSize}px`;
    },
    
    resetSettings() {
      this.isDarkMode = false;
      this.fontSize = 16;
      this.language = 'zh-CN';
      
      this.applySettings();
      localStorage.removeItem('app-settings');
    }
  },
  
  getters: {
    getCurrentFontSize: (state) => state.fontSize,
    getIsDarkMode: (state) => state.isDarkMode,
    getLanguage: (state) => state.language,
  }
});