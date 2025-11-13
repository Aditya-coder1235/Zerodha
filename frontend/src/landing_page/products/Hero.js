import React from 'react';

function Hero() {
    return ( 
        <div className="container text-center">
            <br />
            <div className="row mt-5">
                <div className="col-12 mb-5">
                    <h1>Zerodha Products</h1>
                    <p className='fs-4 text-muted'>Sleek, modern, and intuitive trading platforms</p>
                    <p className='fs-5'>Check out our <a href="" style={{textDecoration:"none"}}>investment offerings →</a></p>
                </div>
            </div>
            <hr className='mt-5 text-muted mb-5' />
        </div>
     );
}

export default Hero;