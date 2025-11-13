import React from 'react';

function RightSection({ imageURl, productName, productDescription,learnMore }) {
    return ( 
        <div className="container " >
            <div className="row" style={{height:"500px",width:"100%"}}>
                <div className="col-5 mt-5">
                    <h1 className='mt-5 ms-5'>{productName}</h1>
                    <p className='fs-5 mt-5 ms-5 text-muted'>{productDescription}</p>
                    <div className='fs-5 mb-5 ms-5'>
                        <a href={learnMore}>Learn more→</a>
                    </div>
                </div>
                <div className="col-1"></div>
                <div className="col-6" style={{height:"100%"}}>
                    <img src={imageURl} alt="" />
                </div>
            </div>
        </div>
     );
}

export default RightSection;