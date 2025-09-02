function Drawer({ onClickClose, onItemRemove, items = [] }) {
  return (
    <div className='overlay'>
      <div className='drawer'>
        <h2 className='mb-30 d-flex justify-between'>
          Корзина
          <img
            className='removeBtn cu-p'
            src='/img/remove.svg'
            alt='close'
            onClick={onClickClose}
          />
        </h2>

        {items.length > 0 ? (
          <div>
            <div className='items'>
              {items.map((items) => (
                <div className='cartItem d-flex align-center mb-20 '>
                  <div
                    className='cartItemImg'
                    style={{ backgroundImage: `url(${items.imgURL})` }}
                  ></div>
                  <div className='mr-20 flex'>
                    <p>{items.name} </p>
                    <b>{items.price} kzt.</b>
                  </div>
                  <img
                    className='removeBtn'
                    src='/img/remove.svg'
                    alt='remove'
                    onClick={() => onItemRemove(items.id)}
                  />
                </div>
              ))}
            </div>
            <div className='items'>
              {items.map((items) => (
                <div className='cartItem d-flex align-center mb-20 '>
                  <div
                    className='cartItemImg'
                    style={{ backgroundImage: `url(${items.imgURL})` }}
                  ></div>
                  <div className='mr-20 flex'>
                    <p>{items.name} </p>
                    <b>{items.price} kzt.</b>
                  </div>
                  <img
                    className='removeBtn'
                    src='/img/remove.svg'
                    alt='remove'
                    onClick={() => onItemRemove(items.id)}
                  />
                </div>
              ))}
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
        ) : (
          <div className='cartEmpty d-flex align-center justify-center flex-column flex'>
            <img
              className='mb-20'
              src='/img/empty-cart.jpg'
              width={120}
              alt='empty-cart'
            />
            <h2>Корзина пустая</h2>
            <p className='opacity-6'>Добавьте хотя бы одну пару Sneakers</p>
            <button className='greenButton' onClick={onClickClose}>
              <img src='/img/arrow.svg' alt='arrow' />
              Вернуться назад
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Drawer
