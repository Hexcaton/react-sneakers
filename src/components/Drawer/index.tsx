import React from 'react'
import { DrawerProps } from '../../types'

function Drawer({ onClickClose, onItemRemove, items = [] }: DrawerProps): React.ReactElement {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0)
  const tax = Math.round(totalPrice * 0.05)
  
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
              {items.map((item) => (
                <div key={item.id} className='cartItem d-flex align-center mb-20 '>
                  <div
                    className='cartItemImg'
                    style={{ backgroundImage: `url(${item.imgURL})` }}
                  ></div>
                  <div className='mr-20 flex'>
                    <p>{item.name} </p>
                    <b>{item.price} kzt.</b>
                  </div>
                  <img
                    className='removeBtn'
                    src='/img/remove.svg'
                    alt='remove'
                    onClick={() => onItemRemove(item.id)}
                  />
                </div>
              ))}
            </div>
            <div className='cartTotalBlock'>
              <ul>
                <li>
                  <span>Итого:</span>
                  <div></div>
                  <b>{totalPrice} kzt.</b>
                </li>
                <li>
                  <span>Налог 5%:</span>
                  <div></div>
                  <b>{tax} kzt.</b>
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
