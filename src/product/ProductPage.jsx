import LeftSection from "./LeftSection";

import Hero from "../product/Hero";
import RightSection from "./RightSection";
import Universe  from "./Universe";
export default function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        productImage="Photos/kite.png"
        Description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        productName="Kite"
        tryDemoLink="try demo →"
        learnMoreLink="Learn more →"
        googleplayImg="Photos/googlePlayBadge.svg"
        appleImg="Photos/appstoreBadge.svg"
      />
      <RightSection  productImage="Photos/products-console.png"
    Description="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
    productName="Console"
    
    learnMoreLink="Learn more  → "
    
    />
      <LeftSection
        productImage="Photos/coin.png"
        Description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        productName="Coin"
        tryDemoLink="Coin →"
        
        googleplayImg="Photos/googlePlayBadge.svg"
        appleImg="Photos/appstoreBadge.svg"
      />
      <RightSection  productImage="Photos/products-kiteconnect.png"
    Description="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
    productName="Kite Connect API"
    
    learnMoreLink="Kite Connect → "
   
/>  
      <LeftSection
        productImage="Photos/varsity-products.png"
        Description="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        productName="Varsity mobile"
       
        
        googleplayImg="Photos/googlePlayBadge.svg"
        appleImg="Photos/appstoreBadge.svg"
        knowMore="Want to know more about our technology stack? Check out the Zerodha.tech blog."
      />
      <Universe/>
    </>
  );
}
