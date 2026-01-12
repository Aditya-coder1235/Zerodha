import React from 'react';
import { useNavigate } from 'react-router-dom';

function OpenAccount() {
    const navigate=useNavigate()
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <h1 className='mt-2'>
                    Open a Zerodha account
                </h1>
                <p style={{ fontSize: "1.2rem" ,opacity:"0.7"}}>
                    Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
                </p>
                <button className='p-3 fs-5 mt-3' style={{ width: "18%", height: "50px", margin: "0 auto", backgroundColor: "#387ed1", color: "#fff", border: "1px solid rgba(0, 0, 0, 0) ", borderRadius: "3px", display: 'flex', alignItems: "center", justifyContent: "center" }} onClick={()=>navigate('/signup')}>
                    Sign up for free
                </button>
            </div>
        </div>
     );
}

export default OpenAccount;