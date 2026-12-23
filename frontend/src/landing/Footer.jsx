import React from 'react';

function Footer() {
    return (
        <div className="container pb-3">
            <div className="row">
                <div className="lg:col col-6 p-2 mb-9 lg:mb-0">
                    <img className='mb-5 w-50' src="images/logo.svg" alt="logo" />
                    <p className='fs-sm mb-5'>
                        &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved
                    </p>
                    <div className=''>
                        <a href=""><i className="fa-brands fa-twitter fs-lg me-1 fg-3"></i></a>
                        <a href=""><i className="fa-brands fa-square-facebook fs-lg mx-1 fg-3"></i></a>
                        <a href=""><i className="fa-brands fa-instagram fs-lg mx-1 fg-3"></i></a>
                        <a href=""><i className="fa-brands fa-linkedin-in fs-lg mx-1 fg-3"></i></a>
                        <a href=""><i className="fa-brands fa-telegram fs-lg ms-1 fg-3"></i></a>
                    </div>
                </div>
                <div className="lg:col col-6 p-2 mb-9 lg:mb-0">
                    <p>Company</p>
                    <div className='fg-3'>
                        <p>About</p>
                        <p>Products</p>
                        <p>Pricing</p>
                        <p>Referral Programme</p>
                        <p>Careers</p>
                        <p>Zerodha.tech</p>
                        <p>Press &amp; Media</p>
                        <p>Zerodha cares (CSR)</p>
                    </div>
                </div>
                <div className="lg:col col-6 p-2 mt-9 lg:mt-0">
                    <p>Support</p>
                    <div className='fg-3'>
                        <p>Contact</p>
                        <p>Support portal</p>
                        <p>Z-Connect blog</p>
                        <p>List of charges</p>
                        <p>Downloads &amp; resources</p>
                    </div>
                </div>
                <div className="lg:col col-6 p-2 mt-9 lg:mt-0">
                    <p>Account</p>
                    <div className='fg-3'>
                        <p>Open an account</p>
                        <p>Fund transfer</p>
                        <p>60-day challenge</p>
                    </div>
                </div>
            </div>
            <p className='fs-xs fg-3 text-center'>
                Made by Inayat &#10084;&#65039;
            </p>
        </div>
    );
}

export default Footer;