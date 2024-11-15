import { defineStore } from "pinia";

export const useCameraStore = defineStore("camera", {
  state: () => ({
    videoData: {},
    mediaStreamTrack: [],
  }),
  actions: {
    async cameraOn(videoDom) {
        // 開啟攝影機
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            this.mediaStreamTrack = stream.getTracks();
            this.videoData = videoDom
            this.videoData.srcObject = stream;
        } catch (err) {
            console.error(err)
        }
    },
    cameraOff() {
      // 關閉攝影機
      if (this.mediaStreamTrack.length) {
        this.mediaStreamTrack.forEach((track) => {
          track.stop();
        });
      }
    },
  },
});
