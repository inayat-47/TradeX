import React from 'react'
import UniverseComponent from './UniverseComponent';

function Universe() {
    return (
        <div className="container mb-12">
            <h2 className='fw-normal text-center'>The Zerodha Universe</h2>
            <p className='text-center py-6'>Extend your trading and investment experience even further with our partner platforms</p>
            <div className="row">
                <UniverseComponent
                    imgURL="images/zerodhaFundhouse.png"
                    imgDescription="Zerodha Fund House"
                    imgContent="Our asset management venture that is creating simple and transparent index funds to help you save for your goals."
                />
                <UniverseComponent className="col-4"
                    imgURL="images/sensibullLogo.svg"
                    imgDescription="SensiBull"
                    imgContent="Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more."
                />
                <UniverseComponent className="col-4"
                    imgURL="images/tijori.svg"
                    imgDescription="Tijori"
                    imgContent="Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more."
                />
                <UniverseComponent
                    imgURL="images/streakLogo.png"
                    imgDescription="Streak"
                    imgContent="Systematic trading platform that allows you to create and backtest strategies without coding."
                />
                <UniverseComponent className="col-4"
                    imgURL="images/smallcaseLogo.png"
                    imgDescription="SmallCase"
                    imgContent="Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs."
                />
                <UniverseComponent className="col-4"
                    imgURL="images/dittoLogo.png"
                    imgDescription="Ditto"
                    imgContent="Personalized advice on life and health insurance. No spam and no mis-selling."
                />
            </div>
        </div>
    );
}

export default Universe;