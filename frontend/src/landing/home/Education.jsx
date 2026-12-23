import React from 'react'

function Education() {
    return (  
        <div className="container align-items-center justify-content-center" style={{margin: "10rem auto", }}>
            <div className="row">
                <div className="lg:col-6 col-12 mb-9 lg:mb-0">
                    <img src="images/education.svg" width="70%" alt="" />
                </div>
                <div className="lg:col-6 col-12 mt-9 lg:mt-0">
                    <h3>Free and open market education</h3>
                    <p className='my-7'>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href="#">Versity <i className="fa-solid fa-arrow-right-long"></i></a>
                    <p className='my-7'>Trading Q&amp;A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href="#">Trading Q&amp;A <i className="fa-solid fa-arrow-right-long"></i></a>
                </div>
            </div>
        </div>
    );
}

export default Education;