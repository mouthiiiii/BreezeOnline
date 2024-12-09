import axios from "axios"

const BASE_URL = 'http://192.168.50.205:9984/api/display/function'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUploadCamera = (formData) => {
    return apiClient.post('/upload_camera', formData)
}

export const postSendingEmail = (params, formData) => {
    // 寄送信件功能
    return apiClient.post('/sending_email', formData, { params })
}
