import styles from './Card.module.scss'
import React from 'react'
import { CardProps } from '../../types'

function Card({ name, price, imgURL, toFavorite, toCart, isInCart = false }: CardProps): React.ReactElement {
  const [addToFavorite, setAddToFavorite] = React.useState<boolean>(false)

  const onClickPlus = (): void => {
    toCart({ name, price, imgURL })
  }

  const onClickHeart = (): void => {
    toFavorite({ name, price, imgURL })
    setAddToFavorite(!addToFavorite)
  }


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
          src={isInCart ? '/img/checked.svg' : '/img/check.svg'}
          alt='addToCart'
          onClick={onClickPlus}
        />
      </div>
    </div>
  )
}

export default Card
