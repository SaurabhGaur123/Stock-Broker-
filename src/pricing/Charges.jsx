export default function Charges({
  chargesHeading_1,
  chargesHeading_2,
  chargesHeading_3,
  horiLink_1,
  horiLink_2,
  horiLink_3,
  horiLink_4,
  horiLink_5,
  horiLink_6,
  horiLink_7,
  horiLink_8,
  horiLink_9,
}) {
  return (
    <>
     <h4 className="container mt-5 mb-4"  >Charges for account opening    </h4>
     <div className="container border">
        <div className="row p-3 border">
            <div className="col">Types of account</div>
            <div className="col-6"></div>
            <div className="col">Charges</div>
        </div>
            
        <div className="row m-3">
            <div className="col  text-muted">Online account</div>
            <div className="col-6"></div>
            <div className="col  text-muted">free</div>
        </div>

        <div className="row m-3">
            <div className="col  text-muted">Offline account</div>
            <div className="col-6"></div>
            <div className="col  text-muted">free</div>
        </div>

        <div className="row m-3 ">
            <div className="col  text-muted">NRI account (offline only)</div>
            <div className="col-6"></div>
            <div className="col  text-muted">₹ 500</div>
        </div>

        <div className="row m-3">
            <div className="col  text-muted">Partnership, LLP, HUF, or Corporate accounts (offline only)</div>
            <div className="col-6"></div>
            <div className="col  text-muted">₹ 500</div>
        </div>
     
     



     </div>


    <h4 className="container pt-5 pb-3 text-muted">Charges for optional value added services</h4>
      <div className="container border mb-5">
        
        <div className="row border p-3 ">
          <div className="col ">Service</div>
          <div className="col ">Billing Frquency</div>
          <div className="col ">Charges</div>
        </div>
        <div className="row  p-3  ">
          <div className="col text-muted">Tickertape</div>
          <div className="col text-muted">Monthly / Annual</div>
          <div className="col text-muted" >Free: 0 | Pro: 249/2399</div>
        </div>

        <div className="row  p-3  ">
          <div className="col text-muted">Smallcase</div>
          <div className="col text-muted"> Per transaction</div>
          <div className="col text-muted">Buy & Invest More: 100 | SIP: 10</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">Kite Connect</div>
          <div className="col text-muted"> Monthly</div>
          <div className="col text-muted">Connect: 2000 | Historical: 2000</div>
        </div>
      </div>
    </>
  );
}
