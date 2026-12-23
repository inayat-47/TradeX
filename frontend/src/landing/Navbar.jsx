import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav className="navbar lg:navbar-expand bg-1 fg-2" data-bs-theme="light">
            <div className="container">
                <div className="row">
                    <div className="col-5 lg:col-2 d-flex justify-content-center align-item-center">
                        <Link className="navbar-brand w-100" to="/">
                            <img src="images/logo.svg" alt="brand" width="100%" />
                        </Link>
                    </div>
                    <div className="col-5 lg:col-5"></div>
                    <div className="col-2 lg:col-5">
                        <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarNavMenu" aria-controls="navbarNavMenu" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" aria-hidden="true"></span>
                        </button>
                        <dialog className="drawer drawer-end" id="navbarNavMenu" aria-labelledby="navbarNavMenuLabel">
                            <div className="drawer-header">
                                <h5 className="drawer-title" id="navbarNavMenuLabel">Menu</h5>
                                <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
                            </div>
                            <div className="drawer-body">
                                <ul className="navbar-nav">
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/signup">Signup</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/about">About</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/product">Products</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/pricing">Pricing</Link>
                                    </li>
                                    <li className="nav-item">
                                        <Link className="nav-link" to="/support">Support</Link>
                                    </li>
                                    <li className="nav-item">
                                        <button className="nav-link" type="button" data-bs-toggle="menu" aria-expanded="false">
                                            <span className="d-block d-lg-none">More</span>
                                        </button>
                                        <div className="menu p-9" style={{minWidth: "max-content"}}>
                                            <div className="container p-0">
                                                <div className="row flex-nowrap">
                                                    <div className="col-3 text-nowrap w-max m-3">
                                                        <a className="text-decoration-none text-center" href="#">
                                                            <img className="d-block mx-auto" src="images/kite-logo.svg" alt="kite" width="50%" />
                                                            <h6 className="fg-1">Kite</h6>
                                                            <p className="fs-xs fg-3 fw-normal">Trading Platform</p>
                                                        </a>
                                                    </div>

                                                    <div className="col-3 text-nowrap w-max m-3">
                                                        <a className="text-decoration-none text-center" href="#">
                                                            <img className="d-block mx-auto" src="images/console.svg" alt="console" width="72%" />
                                                            <h6 className="fg-1">Console</h6>
                                                            <p className="fs-xs fg-3 fw-normal">Backoffice</p>
                                                        </a>
                                                    </div>

                                                    <div className="col-3 text-nowrap w-max m-3">
                                                        <a className="text-decoration-none text-center" href="#">
                                                            <img className="d-block mx-auto" src="images/kite-connect.svg" alt="kite-connect" width="53%" />
                                                            <h6 className="fg-1">Kite Connect</h6>
                                                            <p className="fs-xs fg-3 fw-normal">Trading APIs</p>
                                                        </a>
                                                    </div>

                                                    <div className="col-3 text-nowrap w-max m-3">
                                                        <a className="text-decoration-none text-center" href="#">
                                                            <img className="d-block mx-auto" src="images/coin.svg" alt="coin" width="62%" />
                                                            <h6 className="fg-1">Coin</h6>
                                                            <p className="fs-xs fg-3 fw-normal">Mutual funds</p>
                                                        </a>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col">
                                                        <h5 className='mt-5'>Education</h5>
                                                        <div className="d-flex">
                                                            <a href="#" className='mx-3 px-3'>
                                                                <img src="images/varsity (1).png" alt="varsity" width="100%" className='my-5' />
                                                                <p className='fs-xs fg-3 fw-normal'>Varsity</p>
                                                            </a>
                                                            <a href="#" className='mx-3 px-3'>
                                                                <img src="images/tqna.png" alt="tqna" width="70%" className='my-5' />
                                                                <p className='fs-xs fg-3 fw-normal'>Trading Q&amp;A</p>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </dialog>
                    </div>
                </div>
            </div>
        </nav >
    );
}

export default Navbar;