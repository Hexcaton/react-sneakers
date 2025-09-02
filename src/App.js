import React from 'react'
import axios from 'axios'
import Header from './components/Header'
import Drawer from './components/Drawer'
import Card from './components/Card'

function App() {
  const [items, setItems] = React.useState([])
  const [itemsInCart, setItemsInCart] = React.useState([])
  const [itemsInFavorite, setItemsInFavorite] = React.useState([])
  const [searchValue, setSearchValue] = React.useState('')
  const [cartOpened, setCartOpened] = React.useState(false)

  React.useEffect(() => {
    axios
      .get('https://68b4e3d445c9016787715317.mockapi.io/items')
      .then((res) => setItems(res.data))
    axios
      .get('https://68b4e3d445c9016787715317.mockapi.io/cart')
      .then((res) => setItemsInCart(res.data))
  }, [])

  const toCart = (items) => {
    axios.post('https://68b4e3d445c9016787715317.mockapi.io/cart', items)
    setItemsInCart((prev) => [...prev, items])
  }

  const fromCart = (id) => {
    axios.delete(`https://68b4e3d445c9016787715317.mockapi.io/cart/${id}`)
    setItemsInCart((prev) => prev.filter((item) => item.id !== id))
  }

  return (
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
                setSearchValue(event.target.value)
              }}
              value={searchValue}
            />
          </div>
        </div>
        <div className='d-flex flex-wrap'>
          {items
            .filter((item) =>
              item.name.toLowerCase().includes(searchValue.toLowerCase())
            )
            .map((items) => (
              <Card
                key={items.imgURL}
                name={items.name}
                price={items.price}
                imgURL={items.imgURL}
                toCart={toCart}
                toFavorite={(items) => {
                  setItemsInFavorite([...itemsInFavorite, items])
                }}
              />
            ))}
        </div>
      </div>
    </div>
  )
}

export default App
