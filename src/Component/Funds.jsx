import Home from "./Home";
import Watchlist from "./Watchlist";
export default function Funds() {
  return (
    <>
      <Watchlist />
      <Home />
      <div
        className="container border"
        style={{
          position: "absolute",
          left: "360px",
          height: "510px",
          width: "66.7%",
           zIndex:"1000"
        }}
      >
        <div className="row">
          <div className="col-3"></div>
          <div className="col d-flex p-4">
            <p className="text-muted mx-4 p-1  ">
              Instant zero-cost fund with UPI
            </p>
            <div className="col  ">
              <button className="btn btn-success">Add Funds</button>
            </div>
            <div className="col ">
              <button className="btn btn-primary">Withdraw</button>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col border mx-1" style={{ height: "408px" }}>
<div className="row m-3 "style={{fontSize:"12px"}}>
              <div className="col-9 text-muted" >Available Margin</div>
              <div className="col">40232</div>
              </div>
            
             
              <div className="row m-3 text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Used Margin</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 border-bottom text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Available Cash</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Opening Balance</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted" style={{fontSize:"12px"}}> 
              <div className="col-9">Payin</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3  text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">SPAN</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted"style={{fontSize:"12px"}}>
              <div className="col-9">Delivery Margin</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Exposure</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 border-bottom text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Options premium </div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted"style={{fontSize:"12px"}}>
              <div className="col-9">Collateral(Liquid funds)</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted" style={{fontSize:"12px"}}>
              <div className="col-9">Collateral(Equity)</div>
              <div className="col">40232</div>
              </div>
              <div className="row m-3 text-muted"style={{fontSize:"12px"}}>
              <div className="col-9">Total Collateral</div>
              <div className="col">40232</div>
              </div>


          </div>


          <div className="col"></div>
        </div>
      </div>
    </>
  );
}
