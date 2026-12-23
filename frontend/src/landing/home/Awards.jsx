import React from 'react';

function Awards() {
    return (
        <div className="container align-items-center justify-content-center">
            <div className="row">
                <div className="lg:col-6 col-12 mb-9 lg:mb-0 d-flex align-items-center justify-content-center">
                    <img src="images/largestBroker.svg" alt="awardImage" />
                </div>
                <div className="lg:col-6 col-12 mt-9 lg:mt-0" style={{ padding: "0 1.5rem" }}>
                    <h1>Largest stock broker in India</h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and Investing in:
                    </p>
                    <div className="row">
                        <div className="lg:col-6 col-12">
                            <ul>
                                <li className='my-3'>Futures and Options</li>
                                <li className='my-3'>Commodity derivaties</li>
                                <li className='my-3'>Currency derivaties</li>
                            </ul>
                        </div>
                        <div className="lg:col-6 col-12">
                            <ul>
                                <li className='my-3'>Stocks &amp; IPOs</li>
                                <li className='my-3'>Direct mutual funds</li>
                                <li className='my-3'>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src="images/pressLogos.png" alt="pressLogos" width="100%" className='mt-5' />
                </div>
            </div>
        </div>
    );
}

export default Awards;