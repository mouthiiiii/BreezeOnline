import axios from "axios"

const BASE_URL = 'http://192.168.50.228:8000/api/display/brand/'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postRecommendUser = (params, formData) => {
    return apiClient.post('/recommend/user', formData, { params })
}