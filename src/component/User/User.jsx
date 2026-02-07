import React from 'react'
import { useParams } from 'react-router'

const User = () => {
    const {myParam}=useParams();
  return (
    <div className='bg-green-600 text-3xl'>User : {myParam}</div>
  )
}

export default User