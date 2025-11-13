import React from 'react';

function Hero() {
    return ( 
        <div className="main">
            <div className="container mt-5 mb-5">
                <div className="row mt-5 mb-5">
                    <div className="col-12 mt-5 mb-5" style={{ textAlign: "center" }}>
                        <h1>Charges</h1>
                        <h4 className='mt-3 mb-5 text-muted'>List of all charges and taxes</h4>
                    </div>
                </div>
            </div>

            <div className="container mt-5">
                <div className="row ">
                    <div className="col-4 mt-5">
                        <img src="/media/images/pricing-eq.svg" alt="pricing" style={{height:"200px" , marginLeft:"20%"}} />
                        <h1 className='ms-5 mt-3'>Free equity delivery</h1>
                        <p className='fs-5 ms-3 text-muted mt-4' >All equity delivery investments (NSE, BSE), are     &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;absolutely free — ₹ 0 brokerage.</p>
                    </div>
                    <div className="col-4 mt-5" >
                        <img src="/media/images/other-trades.svg" alt="pricing" style={{ height: "200px", marginLeft: "20%" }} />
                        <h1 className='ms-5 mt-3'>Intraday and F&O</h1>
                        <p className='fs-5 ms-3 text-muted mt-4' >Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;option trades.</p>
                    </div>
                    <div className="col-4 mt-5">
                        <img src="/media/images/pricing-eq.svg" alt="pricing" style={{  height: "200px", marginLeft: "15%" }} />
                        <h1 className='ms-5 mt-3'>Free direct MF</h1>
                        <p className='fs-5 ms-4 text-muted mt-4' >All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                    </div>
                </div>
            </div>

        </div>
       
     );
}

export default Hero;