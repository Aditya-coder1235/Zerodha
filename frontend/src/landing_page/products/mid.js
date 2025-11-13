import React from 'react';

function Mid() {
    return ( 
        <div className="container">
            <div className="row mb-5">
                <div className="col-7">
                    <img src="/media/images/products-kite.png" alt="prd" style={{marginLeft:"50px"}}/>
                </div>
                <div className="col-5">
                    <h3>Kite</h3>
                    <p className='fs-5 mt-5 text-muted'>Our ultra-fast flagship trading platform with <br />streaming market data, advanced charts, an elegant UI, and <br />more. Enjoy the Kite <br />experience seamlessly on your Android and <br />iOS devices.</p>
                </div>
            </div>
            <div className="row mt-5 ms-5">
                <div className="col-5" style={{marginTop:"150px"}}>
                    <h3>Console</h3>
                    <p className='fs-5 mt-5 text-muted'>The central dashboard for your Zerodha <br />account. Gain insights into your trades and <br />investments with in-depth reports and <br />visualisations.</p>
                </div>
                <div className="col-7">
                    <img src="/media/images/products-console.png" alt="console" />
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-7">
                    <img src="/media/images/products-coin.png" alt="coin" style={{ marginLeft: "50px" }} />
                </div>
                <div className="col-5">
                    <h3>Coin</h3>
                    <p className='fs-5 mt-5 text-muted'>Buy direct mutual funds online, commission- <br />free, delivered directly to your Demat <br />account. Enjoy the investment experience <br />on your Android and iOS devices.</p>
                </div>
            </div>
            <div className="row mt-5 ms-5 mb-5">
                <div className="col-5" style={{ marginTop: "150px" }}>
                    <h3>Varsity mobile</h3>
                    <p className='fs-5 mt-5 text-muted'>An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.
                    </p>
                </div>
                <div className="col-7 mt-5 mb-5">
                    <img src="/media/images/varsity-products.png" alt="varsity" style={{marginLeft:"100px"}} />
                </div>
            </div>
        </div>
     );
}

export default Mid;