import React from 'react';

function CreateTicket() {
    return (
        <>
            <h4 className="mb-3 ms-4">
                Zerodha Support
            </h4>
            <div className="card p-3 mb-4">
                <h5>Knowledge base</h5>
                <p className="text-muted">Top articles to get you unstuck quickly</p>
                <div className="row g-3">
                    {['Account & KYC', 'Funds & Withdrawals', 'Orders & Margin', 'Holdings & Reports'].map(
                        (title, i) => (
                            <div className="col-sm-6" key={i}>
                                <div className="card p-3 shadow-sm h-100">
                                    <h6>{title}</h6>
                                    <p className="small text-muted mb-0">
                                        Learn more about {title.toLowerCase()}.
                                    </p>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>

        </>
    );
}

export default CreateTicket;
