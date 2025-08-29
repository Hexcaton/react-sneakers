function App() {
  return (
    <div className='wrapper clear'>
      <header className='d-flex justify-between align-center p-40'>
        <div className='d-flex align-center'>
          <img src='/img/logo.png' width={40} />
          <div>
            <h3 className='text-uppercase'>React Sneakers</h3>
            <p className='opacity-5'>Магазин Лучших Кроссовок</p>
          </div>
        </div>
        <ul className='d-flex'>
          <li className='mr-30'>
            <img src='/img/cart.svg' width={18} />
            <span>6000 kzt.</span>
          </li>
          <li>
            <img src='/img/user.svg' width={18} />
          </li>
        </ul>
      </header>
      <div className='content'>
        <h1 className='mb-40'>Все кроссовки</h1>

        <div className='d-flex'>
          <div className='card'>
            <img src='/img/sneakers/1.svg' width={133} height={112} />
            <h5>Мужские кроссовки Nike Blazer Mid Suede</h5>
            <div className='d-flex justify-between align-center'>
              <div className='d-flex flex-column'>
                <span>Цена:</span>
                <b>70000 kzt.</b>
              </div>
              <button className='button'>
                <img src='/img/add.svg' width={11} />
              </button>
            </div>
          </div>
          <div className='card'>
            <img src='/img/sneakers/2.svg' width={133} height={112} />
            <h5>Мужские кроссовки Nike Blazer Mid Suede</h5>
            <div className='d-flex justify-between align-center'>
              <div className='d-flex flex-column'>
                <span>Цена:</span>
                <b>70000 kzt.</b>
              </div>
              <button className='button'>
                <img src='/img/add.svg' width={11} />
              </button>
            </div>
          </div>
          <div className='card'>
            <img src='/img/sneakers/3.svg' width={133} height={112} />
            <h5>Мужские кроссовки Nike Blazer Mid Suede</h5>
            <div className='d-flex justify-between align-center'>
              <div className='d-flex flex-column'>
                <span>Цена:</span>
                <b>70000 kzt.</b>
              </div>
              <button className='button'>
                <img src='/img/add.svg' width={11} />
              </button>
            </div>
          </div>
          <div className='card'>
            <img src='/img/sneakers/4.svg' width={133} height={112} />
            <h5>Мужские кроссовки Nike Blazer Mid Suede</h5>
            <div className='d-flex justify-between align-center'>
              <div className='d-flex flex-column'>
                <span>Цена:</span>
                <b>70000 kzt.</b>
              </div>
              <button className='button'>
                <img src='/img/add.svg' width={11} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
