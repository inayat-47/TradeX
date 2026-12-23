import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <div className='container text-center mb-0 pb-0 my-12 py-12'>
            <h3 className='fg-4'>Zerodha Products</h3>
            <h4 className='m-6'>Sleek, modern, and intuitive trading platforms</h4>
            <p>Check out our <Link className='text-decoration-none'>investment offerings <i className="fa-solid fa-arrow-right-long"></i></Link></p>
            <div className='pt-12'>
                <hr className='my-12' />
            </div>
        </div>
    );
}

export default Hero;