import React from 'react'
import { useParams } from 'react-router-dom';

const Restocard = () => {
    const {id} = useParams();
  return (
    <div>
      <h1>Restaurant Id: {id}</h1>
    </div>
  )
}

export default Restocard;