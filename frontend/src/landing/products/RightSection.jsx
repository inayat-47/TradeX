import React from 'react';
import { Link } from 'react-router-dom';

function LeftSection({
    imageURL,
    productName,
    productDescription,
    learnMore
}) {
    return (
        <div className="container mb-12 pb-12">
            <div className="row d-flex align-items-center">
                <div className="lg:col-5 col-12">
                    <h3 className='fw-normal'>{productName}</h3>
                    <p className='py-4'>{productDescription}</p>

                    {
                        learnMore ?
                            <Link to={''} className='text-decoration-none'>
                                {learnMore}<i className="fa-solid fa-arrow-right-long"></i>
                            </Link> : <></>
                    }
                </div>
                <div className="lg:col-7 col-12 d-flex justify-content-center align-items-center">
                    <img className='' src={imageURL} alt={productName} width="80%" />
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
