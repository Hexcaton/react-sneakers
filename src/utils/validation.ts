// Утилиты для валидации данных

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

// Валидация поискового запроса
export const validateSearchQuery = (query: string): ValidationResult => {
  if (!query || typeof query !== 'string') {
    return { isValid: false, error: 'Поисковый запрос не может быть пустым' };
  }
  
  if (query.length > 100) {
    return { isValid: false, error: 'Поисковый запрос слишком длинный' };
  }
  
  // Проверка на потенциально опасные символы
  const dangerousPatterns = /[<>'"&]/;
  if (dangerousPatterns.test(query)) {
    return { isValid: false, error: 'Поисковый запрос содержит недопустимые символы' };
  }
  
  return { isValid: true };
};

// Валидация товара
export const validateItem = (item: any): ValidationResult => {
  if (!item || typeof item !== 'object') {
    return { isValid: false, error: 'Некорректные данные товара' };
  }
  
  if (!item.name || typeof item.name !== 'string' || item.name.length > 200) {
    return { isValid: false, error: 'Некорректное название товара' };
  }
  
  if (!item.price || typeof item.price !== 'number' || item.price < 0 || item.price > 1000000) {
    return { isValid: false, error: 'Некорректная цена товара' };
  }
  
  if (!item.imgURL || typeof item.imgURL !== 'string') {
    return { isValid: false, error: 'Некорректная ссылка на изображение' };
  }
  
  return { isValid: true };
};

// Санитизация строки
export const sanitizeString = (str: string): string => {
  if (typeof str !== 'string') return '';
  
  return str
    .replace(/[<>'"&]/g, '') // Удаляем потенциально опасные символы
    .trim()
    .substring(0, 200); // Ограничиваем длину
};

// Валидация URL изображения
export const validateImageUrl = (url: string): ValidationResult => {
  if (!url || typeof url !== 'string') {
    return { isValid: false, error: 'Некорректная ссылка на изображение' };
  }
  
  try {
    const urlObj = new URL(url);
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return { isValid: false, error: 'Недопустимый протокол' };
    }
    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Некорректный URL' };
  }
};
