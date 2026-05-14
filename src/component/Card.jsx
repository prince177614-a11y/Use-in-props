import React from 'react'

const Card = (props) => {
  return (
    <div className='card'>
      <h1>Name - {props.name}</h1>
      <h1>Role - {props.role}</h1>
    </div>
  )
}

export default Card
