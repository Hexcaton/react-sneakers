function Drawer() {
  return (
    <div className='overlay' style={{ display: '' }}>
      <div className='drawer'>
        <h2 className='mb-30 d-flex justify-between'>
          Корзина
          <img className='removeBtn cu-p' src='/img/remove.svg' alt='remove' />
        </h2>

        <div className='items'>
          <div className='cartItem d-flex align-center mb-20 '>
            <div
              className='cartItemImg'
              style={{ backgroundImage: 'url(/img/sneakers/1.svg)' }}
            ></div>
            <div className='mr-20 flex'>
              <p>Мужские кроссовки Nike Blazer Mid Suede</p>
              <b>70 000 kzt.</b>
            </div>
            <img className='removeBtn' src='/img/remove.svg' alt='remove' />
          </div>
        </div>

        <div className='cartTotalBlock'>
          <ul>
            <li>
              <span>Итого:</span>
              <div></div>
              <b>70000 kzt.</b>
            </li>
            <li>
              <span>Налог 5%:</span>
              <div></div>
              <b>3500 kzt.</b>
            </li>
          </ul>
          <button className='greenButton'>
            Оформить Заказ<img src='/img/arrow.svg' alt='Arrow'></img>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Drawer
