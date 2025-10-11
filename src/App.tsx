import React from 'react'
import Header from './components/Header'
import Drawer from './components/Drawer'
import Card from './components/Card'
import ErrorBoundary from './components/ErrorBoundary'
import { Item, CartItem, FavoriteItem } from './types'
import { fetchItems, fetchCart, addToCart, removeFromCart } from './utils/api'
import { validateSearchQuery, sanitizeString } from './utils/validation'

function App(): React.ReactElement {
  const [items, setItems] = React.useState<Item[]>([])
  const [itemsInCart, setItemsInCart] = React.useState<CartItem[]>([])
  const [itemsInFavorite, setItemsInFavorite] = React.useState<FavoriteItem[]>([])
  const [searchValue, setSearchValue] = React.useState<string>('')
  const [cartOpened, setCartOpened] = React.useState<boolean>(false)

  React.useEffect(() => {
    // Безопасная загрузка данных
    const loadData = async () => {
      try {
        const [itemsData, cartData] = await Promise.all([
          fetchItems(),
          fetchCart()
        ]);
        setItems(itemsData);
        setItemsInCart(cartData);
      } catch (error) {
        console.error('Ошибка при загрузке данных:', error);
      }
    };
    
    loadData();
  }, [])

  const toCart = async (item: Item): Promise<void> => {
    // Проверяем, есть ли уже такой товар в корзине
    const existingItem = itemsInCart.find(cartItem => 
      cartItem.name === item.name && cartItem.price === item.price
    )
    
    if (existingItem) {
      // Если товар уже есть, удаляем его
      await fromCart(existingItem.id)
    } else {
      // Если товара нет, добавляем его
      const addedItem = await addToCart(item)
      if (addedItem) {
        setItemsInCart((prev) => [...prev, addedItem])
      } else {
        // Fallback: добавляем локально, если API недоступен
        setItemsInCart((prev) => [...prev, { ...item, id: Date.now() }])
      }
    }
  }

  const fromCart = async (id: number): Promise<void> => {
    // Сначала удаляем из локального состояния
    setItemsInCart((prev) => prev.filter((item) => item.id !== id))
    
    // Затем пытаемся удалить из API
    const success = await removeFromCart(id)
    if (!success) {
      console.warn('Не удалось удалить товар из API, но он удален локально')
    }
  }

  return (
    <ErrorBoundary>
      <div className='wrapper clear '>
        {cartOpened && (
          <Drawer
            onClickClose={() => setCartOpened(false)}
            items={itemsInCart}
            onItemRemove={fromCart}
          />
        )}
        <Header onClickCart={() => setCartOpened(true)} />

      <div className='content p-40'>
        {/*       Search Block        */}
        <div className='d-flex align-center justify-between mb-40'>
          <h1>
            {searchValue ? `Поиск по запросу ${searchValue}` : 'Все кроссовки'}
          </h1>

          <div className='search-block d-flex'>
            <img src='/img/search.svg' alt='search' />
            {searchValue && (
              <img
                className='cu-p clear'
                src='/img/remove.svg'
                alt='clear'
                onClick={() => setSearchValue('')}
              />
            )}

            <input
              placeholder='Поиск...'
              onChange={(event) => {
                const value = sanitizeString(event.target.value)
                const validation = validateSearchQuery(value)
                if (validation.isValid) {
                  setSearchValue(value)
                } else {
                  console.warn('Некорректный поисковый запрос:', validation.error)
                }
              }}
              value={searchValue}
              maxLength={100}
            />
          </div>
        </div>
        <div className='d-flex flex-wrap'>
          {items
            .filter((item) =>
              item.name.toLowerCase().includes(searchValue.toLowerCase())
            )
            .map((item) => (
              <Card
                key={item.imgURL}
                name={item.name}
                price={item.price}
                imgURL={item.imgURL}
                toCart={toCart}
                isInCart={itemsInCart.some(cartItem => 
                  cartItem.name === item.name && cartItem.price === item.price
                )}
                toFavorite={(item: Item) => {
                  setItemsInFavorite([...itemsInFavorite, item])
                }}
              />
            ))}
        </div>
      </div>
    </div>
    </ErrorBoundary>
  )
}

export default App
