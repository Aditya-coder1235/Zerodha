import React from 'react';


function Hero() {
    return ( 
        <div style={{ backgroundColor: "#f2f2f2", width: "100%"  , height:"240px" }}>
            <div className="row" style={{width:"100%"}}>
                <div className="col-6 mt-5 fw-bold"><h1 style={{ marginLeft: "30px" } }>Support Portal</h1></div>
                <div className="col-6 mt-5"><button className="btn btn-primary btn-lg" style={{marginLeft:"530px" ,width:"140px"}}>My ticket</button></div>
            </div>
            <div className="row">
                <input type="text" placeholder='   Eg: How do i open my account, How do i activate F&O...' style={{width:"96%" ,height:"65px",fontSize:"22px" ,border:"none"}} className='mt-4 ms-4'/>
            </div>
        </div>
     );
}

export default Hero;