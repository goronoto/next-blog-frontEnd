import { postData } from '../types';
import instance from './api';

export const createPost = async (postData: postData) => {
    const response = await instance.post('/posts', postData);
    return response.data;
};
