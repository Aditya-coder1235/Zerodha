import React from 'react';

function NotFound() {
    return ( 
        <div className='container p-5'>
            <div className="row text-center">
                <h1 className='mt-2'>
                   404 Not Found !
                </h1>
                <p style={{ fontSize: "1.2rem" ,opacity:"0.7"}}>
                   Sorry, the page you looking for does not exist.
                </p>
                
            </div>
        </div>
     );
}

export default NotFound;