import React from 'react';

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <img src="media/images/homeHero.svg" alt='heroImage' className='mb-5' style={{height:"300px",width:"50%",margin:"0 auto"}}/>
                <h1 className='mt-2'>
                    Invest in everything
                </h1>
                <p style={{fontSize:"1.2rem"}} className='text-muted'>
                    Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
                </p>
                <button className='p-3 fs-5 mt-3' style={{width:"18%",height:"50px",margin:"0 auto", backgroundColor:"#387ed1", color:"#fff", border:"1px solid rgba(0, 0, 0, 0) ",borderRadius:"3px",display:'flex',alignItems:"center",justifyContent:"center"}}>
                    Sign up for free
                </button>
            </div>
        </div>
     );
}

export default Hero;