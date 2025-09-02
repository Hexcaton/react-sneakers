import styles from './Card.module.scss'
import React from 'react'

function Card({ name, price, imgURL, toFavorite, toCart }) {
  const [addToCart, setAddToCart] = React.useState(false)
  const [addToFavorite, setAddToFavorite] = React.useState(false)

  const onClickPlus = () => {
    toCart({ name, price, imgURL })
    setAddToCart(!addToCart)
  }

  const onClickHeart = () => {
    toFavorite({ name, price, imgURL })
    setAddToFavorite(!addToFavorite)
  }

  React.useEffect(() => {
    console.log('changed')
  }, [addToCart])

  return (
    <div className={styles.card}>
      <div className={styles.favorite} onClick={onClickHeart}>
        <img className='cu-p' src='/img/likeEmpty.svg' alt='Unliked' />
      </div>
      <img src={imgURL} width={133} height={112} alt='Sneakers' />
      <h5>{name}</h5>
      <div className='d-flex justify-between align-center'>
        <div className='d-flex flex-column'>
          <span>стоимость:</span>
          <b>{price} kzt.</b>
        </div>

        <img
          className={styles.plus}
          src={addToCart ? '/img/checked.svg' : '/img/check.svg'}
          alt='addToCart'
          onClick={onClickPlus}
        />
      </div>
    </div>
  )
}

export default Card
