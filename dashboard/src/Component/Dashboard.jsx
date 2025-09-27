import Home from "./Home";
import Watchlist from "./Watchlist";

export default function Dashboard() {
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
        <div className="col p-4 border-bottom">
          <h5>Hi,Users!</h5>
        </div>
        <div className="p-4">Equity</div>
        <div>
          <div className="p-4 d-flex border-bottom">
            <h3 >
              3.75K
              <div><p style={{fontSize:"10px"}}>Margin available</p></div>
            </h3>
            <div className="mx-5 text-muted"><p>Margin Used 0</p></div>
            <div className="mx-5  text-muted"><p>Opening balance 3.74k</p></div>
          </div>
         
          
        </div>
        <div className="p-4">Holdings</div>
        <div>
          <div className="p-4 d-flex border-bottom">
            <h3 >
              1.55K
              <div><p style={{fontSize:"10px"}}>Margin available</p></div>
            </h3>
            <div className="mx-5 text-muted"><p>Current Value 37.7k</p></div>
            <div className="mx-5  text-muted"><p>Increment 29.5k</p></div>
          </div>
         
          
        </div>
      </div>
    </>
  );
}
