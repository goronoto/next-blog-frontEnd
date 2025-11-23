import { UsersData } from '../types/index'
import instance from './api'

export const registerUser = async (credentials:UsersData) => {
    const {data} = await instance.post('/users/register',credentials)
    return data
}