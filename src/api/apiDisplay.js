import axios from "axios"

const BASE_URL = 'http://127.0.0.1:8000/api/display/'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const getBanner = () => {
    return apiClient.get('/banner')
}