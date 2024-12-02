import { defineStore } from 'pinia'

export const useStageStore = defineStore('stage', {
  state: () => ({
    stage: false, // 燈光開關
  }),

  actions: {
    setStageToggle(boolean) {
        this.stage = boolean
    }
  },
})