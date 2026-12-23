import React from 'react';
import { Link } from 'react-router-dom';

function LeftSection({
    imageURL,
    productName,
    productDescription,
    tryDemo,
    learnMore,
    googlePlay,
    appStore
}) {
    return (
        <div className="container mb-12 pb-12">
            <div className="row d-flex align-items-center">
                <div className="lg:col-7 col-12 lg:mb-0 mb-12">
                    <img src={imageURL} alt={productName} width="80%" />
                </div>

                <div className="lg:col-5 col-12">
                    <h3 className='fw-normal'>{productName}</h3>
                    <p className='py-4'>{productDescription}</p>

                    <div className="container-fluid my-5 px-0 text-nowrap">
                        <div className="row">
                            {tryDemo ?
                                <div className="col-4">
                                    <Link to={''} className='text-decoration-none'>{tryDemo}<i className="fa-solid fa-arrow-right-long"></i></Link>
                                </div> : <></>
                            }
                            {learnMore ?
                                <div className="col-3">
                                    <Link to={''} className='text-decoration-none'>{learnMore}<i className="fa-solid fa-arrow-right-long"></i></Link>
                                </div> : <></>
                            }
                        </div>
                    </div>

                    <div className="container px-0">
                        <div className="row">
                            <div className="col-4">
                                <Link to={googlePlay}>
                                    <img src="/images/googlePlayBadge.svg" alt="Google Play" />
                                </Link>
                            </div>
                            <div className="col-3">
                                <Link to={appStore}>
                                    <img src="/images/appstoreBadge.svg" alt="App Store" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
