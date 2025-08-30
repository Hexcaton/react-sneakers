function Header() {
  return (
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
  )
}

export default Header
