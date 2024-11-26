import { defineStore } from "pinia";

export const useCategoryStore = defineStore("category", {
  state: () => ({
    category: '',
  }),
  actions: {
    setCategory(newValue) {
        this.category = newValue
    }
  },
});
