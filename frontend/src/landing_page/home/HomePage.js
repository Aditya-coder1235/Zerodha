import React from 'react';
import Hero  from './Hero'
import Awards from './Awards'
import Education from './Education'
import Pricing from './Pricing'
import Stats from './Stats'
import OpenAccount from '../OpenAcount';
import NavBar from '../NavBar';
import Footer from '../Footer';

function HomePage() {
    return ( 
        <>
        <Hero/>
        <Stats/>
        <Pricing/>
        <Education/>
        <OpenAccount/>
        </>
     );
}

export default HomePage;