import { loginData } from '../types';
import instance from './api';

export const loginUser = async (credentials: loginData) => {
    const { data } = await instance.post('/users/login', credentials);
    return data;
};
