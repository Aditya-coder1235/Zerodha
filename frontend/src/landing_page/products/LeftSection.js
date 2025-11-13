import React from 'react';

function LeftSection({ imageURl, productName, productDescription, tryDemo, learnMore, goolePlay, appStore }) {
    return (
        <div className="container mt-3">
            <div className="row">
                <div className="col-6 p-5">
                    <img src={imageURl} alt="" />
                </div>
                <div className="col-1"></div>
                <div className="col-5 mt-5">
                    <h1>{productName}</h1>
                    <p className='fs-5 mt-5 text-muted'>{productDescription}</p>
                    <div className='fs-5 mb-5' style={{display:"flex",gap:"50px"}}>
                        <a href={tryDemo}>Try demo→</a>
                        <a href={learnMore}>Learn more→</a>
                    </div>
                    <div style={{ display: "flex", gap: "20px" }}>
                        <a href={goolePlay}><img src="/media/images/google-play-badge.svg" alt="" /></a>
                        <a href={appStore}><img src="/media/images/appstore-badge.svg" alt="" /></a>
                    </div>
                    
                </div>
            </div>
        </div>
    );
}

export default LeftSection;