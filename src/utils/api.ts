import axios, { AxiosResponse, AxiosError } from 'axios';
import { Item, CartItem } from '../types';
import { validateItem } from './validation';

// Конфигурация axios с базовыми настройками безопасности
const apiClient = axios.create({
  timeout: 10000, // 10 секунд таймаут
  headers: {
    'Content-Type': 'application/json',
  },
});

// Интерцептор для обработки ошибок
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    console.error('API Error:', error.message);
    
    // Обработка различных типов ошибок
    if (error.response) {
      const status = error.response.status;
      if (status === 404) {
        console.warn('Ресурс не найден');
      } else if (status >= 500) {
        console.error('Ошибка сервера');
      }
    } else if (error.code === 'ECONNABORTED') {
      console.error('Превышено время ожидания запроса');
    }
    
    return Promise.reject(error);
  }
);

// Безопасное получение товаров
export const fetchItems = async (): Promise<Item[]> => {
  try {
    const response = await apiClient.get<Item[]>('https://68b4e3d445c9016787715317.mockapi.io/items');
    
    // Валидация полученных данных
    const validItems = response.data.filter(item => {
      const validation = validateItem(item);
      if (!validation.isValid) {
        console.warn('Некорректный товар:', item, validation.error);
        return false;
      }
      return true;
    });
    
    return validItems;
  } catch (error) {
    console.error('Ошибка при загрузке товаров:', error);
    return []; // Возвращаем пустой массив в случае ошибки
  }
};

// Безопасное получение корзины
export const fetchCart = async (): Promise<CartItem[]> => {
  try {
    const response = await apiClient.get<CartItem[]>('https://68b4e3d445c9016787715317.mockapi.io/cart');
    
    // Валидация товаров в корзине
    const validCartItems = response.data.filter(item => {
      const validation = validateItem(item);
      if (!validation.isValid) {
        console.warn('Некорректный товар в корзине:', item, validation.error);
        return false;
      }
      return true;
    });
    
    return validCartItems;
  } catch (error) {
    console.error('Ошибка при загрузке корзины:', error);
    return [];
  }
};

// Безопасное добавление в корзину
export const addToCart = async (item: Item): Promise<CartItem | null> => {
  try {
    // Валидация перед отправкой
    const validation = validateItem(item);
    if (!validation.isValid) {
      console.error('Некорректные данные товара:', validation.error);
      return null;
    }
    
    const response = await apiClient.post<CartItem>('https://68b4e3d445c9016787715317.mockapi.io/cart', item);
    return response.data;
  } catch (error) {
    console.error('Ошибка при добавлении в корзину:', error);
    return null;
  }
};

// Безопасное удаление из корзины
export const removeFromCart = async (id: number): Promise<boolean> => {
  try {
    if (!id || typeof id !== 'number' || id <= 0) {
      console.error('Некорректный ID товара');
      return false;
    }
    
    await apiClient.delete(`https://68b4e3d445c9016787715317.mockapi.io/cart/${id}`);
    return true;
  } catch (error) {
    console.error('Ошибка при удалении из корзины:', error);
    return false;
  }
};
