import React from 'react'

function Stats() {
    return (
        <div className="container align-items-center justify-content-center" style={{ marginTop: '10rem' }}>
            <div className="row">
                <div className="lg:col-6 col-12 mb-9 lg:mb-0" style={{ paddingRight: "2rem" }} >
                    <h1 style={{ marginBottom: "2rem" }} className='fs-2xl'>Trust with confidence</h1>
                    <h3 className='fs-xl'>Customer-first always</h3>
                    <p style={{ color: "gray" }}>That's why 1.3+ crore customers turst Zerodha with &#8377; 3.5 lakh crores worth of equity investments.</p>
                    <h3>No spam or gimmicks</h3>
                    <p style={{ color: "gray" }}>No gimmicks, spam, "gamfication", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    <h3>The Zerodha Universe</h3>
                    <p style={{ color: "gray" }}>Not just an app, but a whole ecosystem. Our investment in 30+ fintech startup offers you tailored services specific to your needs.</p>
                    <h3>Do better with money</h3>
                    <p style={{ color: "gray" }}>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>
                <div className="lg:col-6 col-12 mt-9 lg:mt-0">
                    <img className="d-block mx-auto" src="images/ecosystem.png" alt="ecosystemImage" width="75%" />
                        <div className='d-flex justify-content-evenly w-100'>
                            <a href="#">Explore your products <i className="fa-solid fa-arrow-right-long"></i></a>
                            <a href="#">Try Kite demo <i className="fa-solid fa-arrow-right-long"></i></a>
                        </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;