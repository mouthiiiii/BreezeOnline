import { defineStore } from 'pinia'

export const useRecommendStore = defineStore('recommend', {
  state: () => ({
    recommendList: [],
  }),

  actions: {
    setRecommendList(list) {
        this.recommendList = list
    }
  },
})