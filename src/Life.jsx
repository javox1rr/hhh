import React, { useState } from 'react';
import logos from './assets/logos.png';
import sc from './assets/sc.png';

const Life = () => {
  const [email, setEmail] = useState('');

  const handleSend = () => {
    if (email.trim() === '') {
      alert('Please enter a valid email address.');
      return
    }
    const el = email;
    setEmail('');
    prompt(`We sent the verification code to the address: ${el}. To register, enter the code in the field`);
  }
  return (
    <div>    
      <div className='life' id='life'>
        <h1 className='lk'>DOWNLOAD APP &<br />GET THE VOUCHER!</h1>
        <p className='lk2'>Get 30% off for first transaction using <br />Rondovision mobile app for now.</p>
        <img className='logos' src={logos} />
        <img className='sc' src={sc}  />
      </div>

      <div className="wf">
        <h1 className='wf1'>JOIN SHOPPING COMMUNITY TO</h1>
        <h1 className='wff1'>GET MONTHLY PROMO</h1>
        <p className='wf2'>Type your email down below and be young wild generation</p>
        
        <div className="inp-con">
          <input 
            className='inp' 
            type="email" 
            placeholder='Add your email here' 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /> 
          <button className='inp-btn' onClick={handleSend}>SEND</button>
        </div>
      </div>
    </div>
  )
}

export default Life;
