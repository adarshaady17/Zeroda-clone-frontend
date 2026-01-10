import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Hero from './Hero';
import Awards from './Awards';
import Pricing from './Pricing';
import Status from './Status';
import Education from './Education';

function Homepage() {
    return ( 
        <div>
            <Navbar />
            <Hero />
            <Awards />
            <Pricing />
            <Status />
            <Education />
            <Footer/>
        </div>
     );
}

export default Homepage;