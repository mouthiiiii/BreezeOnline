import axios from "axios"

const BASE_URL = 'http://localhost:9984/api/display'
const apiClient = axios.create({
    baseURL: BASE_URL,
})

export const getBanner = () => {
    return apiClient.get('/banner')
}