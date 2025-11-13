import React from 'react';

function Team() {
    return ( 
        <div className="container" style={{marginTop:"150px"}}>
            <div className="row">
                <div className="col-6" >
                    <div style={{ height: "310px", width: "300px", border: "1px solid black", borderRadius: "50%", marginLeft: "220px", marginTop: "80px" }}> <img src="/media/images/adi.jpg" alt="founder" style={{ height: "310px", width: "300px", border: "1px solid black", borderRadius: "50%"}} /></div>
                    <h5 className='mt-3' style={{ marginLeft: "280px" }}>ADITYA GIRAWALE</h5>
                    <p className='fs-5' style={{ marginLeft: "310px" }}>Founder, CEO</p>
                </div>
                <div className="col-6">
                    <h3 className='ms-3 mb-5'>People</h3>
                    <p className='fs-5 mt-5'>
                        Aditya bootstrapped and founded Zerodha in 2010 to overcome the <br />hurdles he faced during his decade long stint as a trader. Today, <br />Zerodha has changed the landscape of the Indian broking industry. <br />
                        <br />
                        He is a member of the SEBI Secondary Market Advisory Committee <br />(SMAC) and the Market Data Advisory Committee (MDAC). <br />
                        <br />
                        Playing basketball is his zen. <br />
                        Connect on<a href="" style={{ textDecoration: "none" }}> Homepage /</a> <a href="" style={{ textDecoration: "none" }}>TradingQnA /</a> <a href="" style={{ textDecoration: "none" }}>Twitter</a>  


                    </p>
                </div>
            </div>
            <br />
            <br />
        </div>
     );
}

export default Team;