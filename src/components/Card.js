function Card() {
  return (
    <div className='card'>
      <img src='/img/sneakers/2.svg' width={133} height={112} />
      <h5>Мужские кроссовки Nike Blazer Mid Suede</h5>
      <div className='d-flex justify-between align-center'>
        <div className='d-flex flex-column'>
          <span>стоимость:</span>
          <b>70000 kzt.</b>
        </div>
        <button className='button'>
          <img src='/img/add.svg' width={11} />
        </button>
      </div>
    </div>
  )
}

export default Card
