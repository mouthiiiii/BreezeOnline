import axios from "axios"

const BASE_URL = 'http://192.168.50.228:8000/api/display/'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const getBanner = () => {
    return apiClient.get('/banner')
}