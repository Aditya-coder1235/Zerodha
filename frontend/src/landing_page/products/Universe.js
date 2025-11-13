import React from 'react';

function Universe() {
    return ( 
        <div className="container mt-5">
            <div className="row" style={{ textAlign: "center" }}>
                <h3 >The Zerodha Universe</h3>
                <p className='fs-5 mt-3'>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="row mt-5">
                <div className="col-4">
                    <img src="/media/images/house.png" alt="house" style={{ height: "70px", width: "200px", marginLeft: "100px" }}/>
                    <p className='fs-6 mt-2' style={{ marginLeft: "100px", opacity: "0.5" }}>Our asset management venture <br />
                        that is creating simple and transparent index <br />
                        funds to help you save for your goals.</p>
                </div>
                <div className="col-4">
                    <img src="/media/images/sensibull-logo.svg" alt="bull" style={{ height: "70px", width: "200px", marginLeft: "100px" }} />
                    <p className='fs-6 mt-2' style={{ marginLeft: "100px", opacity: "0.5" }}>Options trading platform that lets you <br />
                        create strategies, analyze positions, and examine <br />
                        data points like open interest, FII/DII, and more.</p>
                </div>
                <div className="col-4">
                    <img src="/media/images/tijori.svg" alt="tigori" style={{ height: "70px", width: "200px", marginLeft: "100px" }} />
                    <p className='fs-6 mt-2' style={{ marginLeft: "100px", opacity: "0.5" }}>Investment research platform <br />
                        that offers detailed insights on stocks, <br />
                        sectors, supply chains, and more.</p>
                </div>
            </div>
            <div className="row mt-5" >
                <div className="col-4" >
                    <img src="/media/images/streak-logo.png" alt="sreake" style={{ height: "70px", width: "200px", marginLeft: "100px" }} />
                    <p className='fs-6 mt-2' style={{ marginLeft: "100px", opacity: "0.5" }}>Systematic trading platform <br />
                        that allows you to create and backtest <br />
                        strategies without coding.</p>
                </div>
                <div className="col-4">
                    <img src="/media/images/smallcase-logo.png" alt="smallcase" style={{ height: "70px", width: "200px", marginLeft: "100px" }} />
                    <p className='fs-6 mt-2' style={{ marginLeft: "100px", opacity: "0.5" }}>Thematic investing platform <br />
                        that helps you invest in diversified <br />
                        baskets of stocks on ETFs.</p>
                </div>
                <div className="col-4">
                    <img src="/media/images/ditto-logo.png" alt="ditto" style={{ height: "50px", width: "180px" ,marginLeft:"100px"}} />
                    <p className='fs-6 mt-2' style={{marginLeft:"100px", opacity:"0.5"}}>Personalized advice on life <br />
                        and health insurance. No spam <br />
                        and no mis-selling.</p>
                </div>
            </div>
            <div className="row mb-5">
                <div className="col-12">
                    <button className='p-3 fs-5 mt-5' style={{ width: "18%", height: "50px", margin: "0 auto", backgroundColor: "#387ed1", color: "#fff", border: "1px solid rgba(0, 0, 0, 0) ", borderRadius: "3px", display: 'flex', alignItems: "center", justifyContent: "center" }}>
                        Sign up for free
                    </button>
                </div>
            </div>
        </div>
     );
}

export default Universe;