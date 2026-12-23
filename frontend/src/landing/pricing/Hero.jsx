import React from 'react'

function Hero() {
    return (
        <div className="container py-12 my-12">
            <h2 className='text-center fw-normal'>Charges</h2>
            <p className='text-center fw-normal fg-3 fs-lg my-6'>List of all charges and taxes</p>
            <div className="row my-12">
                <div className="col-12 md:col-4 p-3 my-6 md:my-0">
                    <div className='w-100 d-flex justify-content-center align-items-center'>
                        <img src="images/pricingEquity.svg" alt="Equity" width="270rem" />
                    </div>
                    <h2 className='text-center my-5'>Free equity delivery</h2>
                    <p className='text-center'>All equity delivery investments (NSE, BSE), are absolutely free — &#8377; 0 brokerage.</p>
                </div>
                <div className="col-12 md:col-4 p-3 my-6 md:my-0">
                    <div className='w-100 d-flex justify-content-center align-items-center'>
                        <img src="images/intradayTrades.svg" alt="intradayTrades" width="270rem" />
                    </div>
                    <h2 className='text-center my-5'>Intraday and F&amp;O trades</h2>
                    <p className='text-center'>Flat &#8377; 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat &#8377;20 on all option trades.</p>
                </div>
                <div className="col-12 md:col-4 p-3 my-6 md:my-0">
                    <div className='w-100 d-flex justify-content-center align-items-center'>
                        <img src="images/pricingMF.svg" alt="pricingMF" width="270rem" />
                    </div>
                    <h2 className='text-center my-5'>Free direct MF</h2>
                    <p className='text-center'>All direct mutual fund investments are absolutely free — &#8377; 0 commissions &amp; DP charges.</p>
                </div>
            </div>
        </div>
    );
}

export default Hero;