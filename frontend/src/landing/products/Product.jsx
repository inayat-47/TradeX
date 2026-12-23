import React from 'react'
import HeroComponent from './Hero.jsx'
import LeftSection from './LeftSection.jsx';
import RightSection from './RightSection.jsx'
import Universe from './Universe.jsx'

function ProductPage() {
    return (
        <>
            <HeroComponent />

            <LeftSection
                imageURL='images/kite.png'
                productName='Kite'
                productDescription='Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices.'
                tryDemo='Try Demo '
                learnMore='Learn More '
                googlePlay=''
                appStore=''
            />

            <RightSection
                imageURL='images/console.png'
                productName='Console'
                productDescription='The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.'
                learnMore='Learn More '
            />

            <LeftSection 
                imageURL='images/coin.png'
                productName='Coin'
                productDescription='Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices.'
                tryDemo='Coin'
                learnMore=''
                googlePlay=''
                appStore=''
            />

            <RightSection
                imageURL='images/kiteconnect.png'
                productName='Kite Connect API'
                productDescription='Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.'
                learnMore='Kite Connect '
            />
            
            <LeftSection 
                imageURL='images/varsity.png'
                productName='Varsity mobile'
                productDescription='An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.'
                tryDemo=''
                learnMore=''
                googlePlay=''
                appStore=''
            />

            <h4 className='fg-4 text-center fw-normal mb-12 pb-12'>Want to know more about our technology stack? Check out the Zerodha.tech blog.</h4>

            <Universe />
        </>
    );
}

export default ProductPage;