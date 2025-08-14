import React, { useState } from 'react'
import Logo from './assets/Logo.png'
import girl from './assets/girl1.png'
import rec from './assets/rec.png'
import bbg1 from './assets/bbg.png'
import bbg2 from './assets/bbg2.png'
import ft from './assets/ft.png'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    function Sign() {
        const fn = prompt("Enter your name:");
        if (!fn) return alert("Name is required");
        const ln = prompt("Enter your lastname:");
        if (!ln) return alert("Lastname is required");
        const el = prompt("Enter your email:");
        if (!el) return alert("Email is required");

        const message = `${fn} ${ln}, we sent the verification code to the address: ${el}. To register, enter the code in the field`;
        const code = prompt(message);
        if (code) {
            alert("Thank you! You have successfully registered.");
        } else {
            alert("Registration has been canceled. Code not entered.");
        }
    }

    return (
        <div>
            <nav>
                <img id='catalogue' className='logo' src={Logo} alt="Logo" />

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(prev => !prev)}
                    aria-label="Toggle menu"
                >
                    ☰
                </button>

                <ul className={`ul ${menuOpen ? 'show' : ''}`}>
                    <li><a href='#catalogue' className='l'>CATALOGUE</a></li>
                    <li><a href='#fashion' className='l'>FASHION</a></li>
                    <li><a href='#favourite' className='l'>FAVOURITE</a></li>
                    <li><a href='#life' className='l'>LIFESTYLE</a></li>
                    <button onClick={Sign} className='btn1'>SIGN UP</button>
                </ul>
            </nav>

            <div className='bg'>
                <strong className='lo'>LET’S <br />EXPLORE <br />UNIQUE <br />CLOTHES.</strong>
                <p className='p1'>Live for Influential and Innovative fashion!</p>
                <img className='rec' src={rec} alt="Rectangle" />
                <img className='bbg1' src={bbg1} alt="Background 1" />
                <img className='bbg2' src={bbg2} alt="Background 2" />
                <button className='btn2'>Shop Now</button>
                <img className='gi' src={girl} alt="Girl" />
            </div>

            <div className="ftt">
                <img className='ft' src={ft} alt="Footer" />
            </div>
        </div>
    );
}

export default Navbar;
