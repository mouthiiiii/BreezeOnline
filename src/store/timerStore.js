import { defineStore } from 'pinia'

export const useTimerStore = defineStore('timer', {
  state: () => ({
    timer: null,
    isListening: false, // 用來標記是否已經在監聽
  }),

  actions: {
    resetTimer(time, router) {
      if (this.timer) {
        clearTimeout(this.timer)
      }

      this.timer = setTimeout(() => {
        router.push('/')
      }, time) // 閒置 `time` 跳轉畫面
    },

    startListening(time, router) {
      if (!this.isListening) {
        const activityEvents = ['mousemove', 'keypress', 'mousedown', 'touchstart']
        activityEvents.forEach(event => {
          window.addEventListener(event, () => this.resetTimer(time, router))
        })
        this.isListening = true
      }

      this.resetTimer(time, router)
    },
  },
})