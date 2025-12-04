import axios from 'axios';
import { Post } from '../types';
const API_URL = 'https://jsonplaceholder.typicode.com';


export const getPosts = async (): Promise<Post[]> => {
  try {
    const response = await axios.get<Post[]>(`${API_URL}/posts`);
    return response.data.slice(0, 20); 
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
};