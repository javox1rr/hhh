import { users2 } from './Data'
import React from 'react'
import rd from './assets/rd.png'
import ar from './assets/ar.png'

const Favourite = () => {
  return (
    <div>
     <img id='favourite' className='rd' src={rd} />
      <div className='dt2'>
        {users2.map((value)=>(<div className='card2' key={value.id}> 
            <img className='fr' src={value.avatar} />
            <h1 className='fr2'>{value.name}</h1>
            <p className='fr3'>Explore Now!</p>
                <img className='ar2' src={ar} />
            </div>))}
      </div>

      
    </div>
  )
}

export default Favourite