import { defineStore } from "pinia";

export const useBrandQrcodeStore = defineStore("brandqrcode", {
  state: () => ({
    value: '',
  }),
  actions: {
    setValue(newValue) {
        this.value = newValue
    }
  },
});
