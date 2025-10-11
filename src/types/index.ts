// Типы для товаров
export interface Item {
  id?: number;
  name: string;
  price: number;
  imgURL: string;
}

// Типы для корзины
export interface CartItem extends Item {
  id: number;
}

// Типы для избранного
export interface FavoriteItem extends Item {
  id?: number;
}

// Пропсы для компонента Card
export interface CardProps {
  name: string;
  price: number;
  imgURL: string;
  toFavorite: (item: Item) => void;
  toCart: (item: Item) => void;
  isInCart?: boolean;
}

// Пропсы для компонента Header
export interface HeaderProps {
  onClickCart: () => void;
}

// Пропсы для компонента Drawer
export interface DrawerProps {
  onClickClose: () => void;
  onItemRemove: (id: number) => void;
  items: CartItem[];
}
