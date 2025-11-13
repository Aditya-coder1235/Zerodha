import React from 'react';

function Brokerage() {
    return ( 
        <div className="container" style={{width:"100%"}}>
            <br /><br /><br />
            <h2 style={{marginLeft:"85px"}}>Demat AMC (Annual Maintenance Charge)</h2>
            <br />
            <table style={{width:"90%",border:"1px solid black",fontSize:"20px" ,marginLeft:"85px" }} >
                <thead>
                    <tr className='p-2'>
                        <th className='p-2'>&nbsp;Type of account</th>
                        <th className='p-2'>Charges</th>

                    </tr>

                </thead>
                <tbody>
                    <tr style={{ border: "1px solid black" }}>

                    </tr>

                    <tr >
                        <td className='p-2'>Online account</td>
                        <td className='p-2'><button className='btn btn-primary btn-sm' style={{ width: "70px" }}>free</button></td>
                    </tr>
                    
                    <tr>
                        <td className='p-2'>Offline account</td>
                        <td className='p-2'><button className='btn btn-primary btn-sm' style={{ width: "70px" }}>free</button></td>
                    </tr>
                    
                    <tr>
                        <td className='p-2'>NRI account (offline only)</td>
                        <td className='p-2'>&#8377;500</td>
                    </tr>
                    
                    <tr>
                        <td className='p-2'>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
                        <td className='p-2'>&#8377;500</td>
                    </tr>
                </tbody>
               
            </table>
            <p style={{fontSize:"13px",marginLeft:"85px",marginTop:"5px"}}>
                * Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). BSDA account holders cannot hold more than one demat account. To learn more about BSDA, <a href="#" style={{textDecoration:"none"}}>click here.</a>
            </p>
            <br />
            <br />
            <div style={{textAlign:"center"}}>
                <h1 className='mt-2'>
                    Open a Zerodha account
                </h1>
                <p style={{ fontSize: "1.2rem" }} className='text-muted'>
                    Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
                </p>
                <button className='p-3 fs-5 mt-3' style={{ width: "18%", height: "50px", margin: "0 auto", backgroundColor: "#387ed1", color: "#fff", border: "1px solid rgba(0, 0, 0, 0) ", borderRadius: "3px", display: 'flex', alignItems: "center", justifyContent: "center" }}>
                    Sign up for free
                </button>
            </div>
            
            <br />
        </div>
     );
}

export default Brokerage;