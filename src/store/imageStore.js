import { defineStore } from 'pinia';

export const useImageStore = defineStore('image', {
  state: () => ({
    imageData: [],
    finalImageData: '',
  }),
  actions: {
    setImageData(data) {
      this.imageData.push(data);
    },
    clearImageData() {
      this.imageData = [];
    },
    setFinalImageData(data) {
      this.finalImageData = data
    },
    clearFinalImageData() {
      this.finalImageData = ''
    },
  }
});