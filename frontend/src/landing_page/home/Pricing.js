import React from 'react';

function Pricing() {
    return (
        <div className='container mt-5' style={{ height: "400px" }}>
            <div className='row mt-5'>
                <div className="col-5 mt-5" style={{ height: "300px" }}>
                    <h2 className='mt-5'>&nbsp;&nbsp;&nbsp;Unbeatable pricing</h2>
                    <p style={{ fontSize: "1.2rem", lineHeight: "1.5", display: "block", marginBlockStart: "1rem", marginBlockEnd: "1rem", marginInlineStart: "0px", marginInlineEnd: "0px", unicodeBidi: "isolate", color: "#666" }}>&nbsp;&nbsp;&nbsp;&nbsp;We pioneered the concept of discount broking and price &nbsp;&nbsp;&nbsp;&nbsp;transparency in India. Flat fees and no hidden charges.</p>
                </div>
                <div className="col-7 mt-5" style={{ display: "flex" }}>
                    <div style={{ fontSize: "15px", height: "100px", display: "flex" }} className='mt-5'><img src="/media/images/pricing-eq.svg" alt="pricing" style={{ height: "100px", width: "110px" }} /> <div className='mr-5' style={{ lineHeight: "1.2", marginTop: "40px" }}>Free account <br />
                        opening</div></div>
                    <div style={{ fontSize: "15px", height: "100px", display: "flex" }} className='mt-5'><img src="/media/images/pricing-eq.svg" alt="pricing" style={{ height: "100px", width: "110px" }} /> <div className='mr-5' style={{ lineHeight: "1.2", marginTop: "40px" }}>Free equity delivery<br />
                        and direct mutual funds</div></div>
                    <div style={{ fontSize: "15px", height: "100px", display: "flex" }} className='mt-5'><img src="/media/images/other-trades.svg" alt="pricing" style={{ height: "100px", width: "110px" }} /><div className='mr-5' style={{ lineHeight: "1.2", marginTop: "40px" }}>Intraday and <br />
                        F&O</div></div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;