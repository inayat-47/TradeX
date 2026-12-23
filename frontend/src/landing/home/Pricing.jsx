import React from 'react'

function Pricing() {
    return (  
        <div className="container align-items-center justify-content-center" style={{marginTop: '10rem'}}>
            <div className="row">
                <div className="lg:col-4 col-12 mb-9 lg:mb-0">
                    <h3>Unbeatable pricing</h3>

                    <p style={{color: "gray", marginTop: '2rem'}}>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="#">See pricing <i className="fa-solid fa-arrow-right-long"></i></a>
                </div>
                <div className="lg:col-2 col-0"></div>
                <div className="lg:col-6 col-12 mt-9 lg:mt-0">
                    <div className="row g-0 text-center">
                        <div className="col-6 border border-emphasized rounded-start p-9 d-flex flex-column justify-content-center align-items-center">
                            <h1 className="mb-4">&#8377; 0</h1>
                            <p>Free equity delivery and direct mutual funds</p>
                        </div>

                        <div className="col-6 border border-emphasized rounded-end p-9 d-flex flex-column justify-content-center align-items-center">
                            <h1 className="mb-4">&#8377; 20</h1>
                            <p>Intraday and F&amp;O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;