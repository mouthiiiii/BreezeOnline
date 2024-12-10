import { defineStore } from 'pinia';

export const useImageStore = defineStore('image', {
  state: () => ({
    imageData: [],
    finalImageData: '',
    binaryImage: null,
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
    setFile(file) {
      this.binaryImage = file
    },
    clearFile() {
      this.binaryImage = null
    }
  }
});