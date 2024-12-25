import axios from 'axios';
// Tao 1 instance cua axios
const request = axios.create({
    baseURL: 'https://tiktok.fullstack.edu.vn/api',
    headers: {
        'Content-Type': 'application/json',
    },
});
// Custom method get
export const get = async (path, options = {}) => {
    try {
        const response = await request.get(path, options);
        return response.data;
    } catch (error) {
        console.log(error);
    }
};

export default request;
