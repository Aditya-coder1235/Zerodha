import React from 'react';

function Education() {
    return ( 
        <div className="container mb-5">
            <div className="row">
                <div className="col-6">
                    <img src="/media/images/index-education.svg" alt="education" />
                </div>
                <div className="col-6">
                    <h2 className='mb-3'>Free and open market education</h2>
                    <p style={{fontSize:"1.2rem",lineHeight:"1.5",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}}className='mt-5'>Varsity, the largest online stock market education book in the world <br />covering everything from the basics to advanced trading.</p>
                    <a href="#"  style={{fontSize:"20px",textDecoration:"none"}}>Varsity <i class="fa-solid fa-arrow-right bi bi-alarm fs-6"></i></a>
                    <p style={{fontSize:"1.2rem",lineHeight:"1.5",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}} className='mt-5'>
                        TradingQ&A, the most active trading and investment community in <br /> India for all your market related queries.
                    </p>
                    <a href="#" style={{fontSize:"20px",textDecoration:"none"}}>TradingQ&A <i class="fa-solid fa-arrow-right bi bi-alarm fs-6"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;