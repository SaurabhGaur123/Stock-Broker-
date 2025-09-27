import React from 'react';
import Award from './Award';
import Hero from './Hero';
import Education from './Education';
import Navbar from './Navbar';
import Princing from './Pricing';
import Stats from './stats';
import OpenAccount from './OpenAccount';
import Footer from '../Footer';


 function HomePage(){
    return(
        <>
         
        <Hero/>
        
        <Award/>
        <Stats/>
       
       
        <Princing/>
        <Education/>
        <OpenAccount/>
            
        
        </>
    )
}
export default HomePage;