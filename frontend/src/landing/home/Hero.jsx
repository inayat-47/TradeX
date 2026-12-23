import React from 'react'

function Hero() {
    return (  
        <div className='container p-5 align-items-center justify-content-center' style={{marginBottom: '7rem'}}>
            <div className='row'>
                <img src="images/homeHero.png" alt="heroImage" className='mb-9'/>
                <h1 className='mt-9 text-center'>Invest in everything</h1>
                <p className='text-center mt-5'>Online platform to invest in stocks, derivaties, mutual funds, and more</p>
                <button className='w-25 pt-3 pb-3 mt-5 mx-auto btn-solid theme-primary' >Sign up Now</button>
            </div>
        </div>
    );
}

export default Hero;
