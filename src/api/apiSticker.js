import axios from "axios"

const BASE_URL = 'http://192.168.50.6:7548/api/display/functiona'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUploadCamera = (formData) => {
    // 取得會員專區內頁內容
    return apiClient.post('/upload_camera', formData)
}

export const postSendingEmail = (params, formData) => {
    // 寄送信件功能
    return apiClient.post('/sending_email', formData, { params })
}
