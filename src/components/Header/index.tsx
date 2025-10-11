import React from 'react'
import { HeaderProps } from '../../types'

function Header({ onClickCart }: HeaderProps): React.ReactElement {
  return (
    <header className='d-flex justify-between align-center p-40'>
      <div className='d-flex align-center'>
        <img src='/img/logo.png' width={40} alt='logo' />
        <div>
          <h3 className='text-uppercase'>React Sneakers</h3>
          <p className='opacity-5'>Магазин Лучших Кроссовок</p>
        </div>
      </div>
      <ul className='d-flex'>
        <li className='mr-30 cu-p' onClick={onClickCart}>
          <img src='/img/cart.svg' width={18} alt='cart' />
          <span>Корзина</span>
        </li>
        <li>
          <img src='/img/user.svg' width={18} alt='user' />
        </li>
      </ul>
    </header>
  )
}

export default Header
