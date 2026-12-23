import React from 'react';
import NavbarComponent from '../Navbar.jsx'
import HeroComponent from './Hero.jsx';
import AwardsComponent from './Awards.jsx';
import StatsComponent from './Stats.jsx';
import PricingComponent from './Pricing.jsx';
import EducationComponent from './Education.jsx';
import OpenAccountComponent from '../OpenAccount.jsx';
import FooterComponent from '../Footer.jsx'

function HomePage() {
    return (  
        <>
            <HeroComponent />
            <AwardsComponent />
            <StatsComponent />
            <PricingComponent />
            <EducationComponent />
            <OpenAccountComponent />
        </>
    );
}

export default HomePage;