import Brokerage from "./Brokerage";

import Hero from "./Hero";
import Charges from "./Charges";

export default function PricingPage() {
  return (
    <>
      <Hero />
      <Brokerage />
      
      <Charges
        chargesHeading_1="Service"
        chargesHeading_2="Billing Frquency"
        chargesHeading_3="Charges"
        horiLink_1="Tickertape"
        horiLink_2=" Monthly / Annual"
        horiLink_3="Free: 0 | Pro: 249/2399"
        horiLink_4="Smallcase"
        horiLink_5="Per transaction"
        horiLink_6="Buy & Invest More: 100 | SIP: 10"
        horiLink_7="Kite Connect"
        horiLink_8=" Monthly"
        horiLink_9="Connect: 2000 | Historical: 2000"
        horiLink_10=""
        horiLink_11=""
    
      />
    </>
  );
}
