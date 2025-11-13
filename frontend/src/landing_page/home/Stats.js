import React from 'react';

function Stats() {
    return ( 
        <div className="container mt-5" >
            <div className="row mt-5">
                <div className="col-5" style={{marginLeft:"0px",display:"block",fontWeight:"400"}}>
                    <div>
                        <h2 className='mb-5'>&nbsp;&nbsp;&nbsp;&nbsp;Trust with confidence</h2>
                        <div className='mt-2'>
                            <h3 className='mt-5'>&nbsp;&nbsp;&nbsp;&nbsp;Customer-first always</h3>
                            <p style={{fontSize:"1.2rem",lineHeight:"1.5",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;That's why 1.6+ crore customers trust Zerodha with ~ ₹6 <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lakh crores of equity investments, making us India’s <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;largest broker; contributing to 15% of daily retail <br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;exchange volumes in India.</p>
                        </div>
                        <div>
                            <h3 className='mt-5'>&nbsp;&nbsp;&nbsp;&nbsp;No spam or gimmicks</h3>
                            <p style={{fontSize:"1.2rem",lineHeight:"1.8",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;No gimmicks, spam, "gamification", or annoying push <br />&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;notifications. High quality apps that you use at your <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pace, the way you like. Our philosophies.</p>
                        </div>
                        <div>
                            <h3 className='mt-5'>&nbsp;&nbsp;&nbsp;&nbsp;The Zerodha universe</h3>
                            <p style={{fontSize:"1.2rem",lineHeight:"1.8",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Not just an app, but a whole ecosystem. Our investments <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;in 30+ fintech startups offer you tailored services <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;specific to your needs.</p>
                        </div>
                        <div>
                            <h3 className='mt-5'>&nbsp;&nbsp;&nbsp;&nbsp;Do better with money</h3>
                            <p style={{fontSize:"1.2rem",lineHeight:"1.8",display:"block",marginBlockStart:"1rem",marginBlockEnd:"1rem",marginInlineStart:"0px",marginInlineEnd:"0px",unicodeBidi:"isolate",color:"#666"}}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;With initiatives like Nudge and Kill Switch, we don't just <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;facilitate transactions, but actively help you do better <br /> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;with your money.</p>
                        </div>
                    </div>
                </div>
                <div className="col-7" style={{marginRight:""}}>
                    <img src="/media/images/ecosystem.png" alt="ecosystem" style={{width:"690px",height:"690px"}}/>
                    <div className='mt-5 ml-5' style={{display:"flex",gap:"50px",marginLeft:"150px"}}>
                        <a href="#" style={{fontSize:"20px",textDecoration:"none"}}>Explore our products <i class="fa-solid fa-arrow-right bi bi-alarm fs-6" ></i></a>
                        <a href="#" style={{fontSize:"20px",textDecoration:"none"}}>Try Kite demo <i class="fa-solid fa-arrow-right bi bi-alarm fs-6"></i></a>
                    </div>
                </div>
            </div>
            <div className="row mt-5">
                <img src="/media/images/press-logos.png" alt="press-logo" style={{width:"60%",margin:"0 auto"}}/>
            </div>
        </div>
     );
}

export default Stats;