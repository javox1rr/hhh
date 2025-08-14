import React from 'react'
import fsh from './assets/fsh.png'
import ar from './assets/ar.png'
import bgg2 from './assets/im.png'
import bbg3 from './assets/bbg.png'
import { users1 } from './Data'

const Fashion = () => {
  return (
    <div>
      <img id='fashion' className='fsh' src={fsh} />
   <div className="dt">
    {users1.map((value)=>(<div className='card' key={value.id}>
        <img className='i1' src={value.avatar} />
        <h1 className='h11'>{value.name}</h1>
        <p className='p2' >Explore Now!</p>
        <img className='ar' src={ar} />
    </div>

    ))}
    </div> 
    <div className="pay">
<img className='bgg' src={bgg2} />
<h1 className='h12'>PAYDAY <br />SALE NOW</h1>
<img className='liu' src={bbg3} />
<p className='p3'>Spend minimal $100 get 30% off <br />voucher code for your next purchase</p>
<h1 className='h13'> 1 June - 10 June 2021</h1>
<p className='p4'>*Terms & Conditions apply</p>
<button className='btn3'>SHOP NOW</button>
    </div>
    </div>
  )
}


export default Fashion