
import { Link } from "react-router-dom";



export default function Signup() {
  return (
    <>
      <div className="container">
        <div className=" fs-2 b m-5 p-5" style={{ color: "#424242" }}>
          <h2 className="p-2">Open a free demat and trading account online</h2>
          <p style={{ fontSize: "18px" }}>
            Start investing brokerage free and join a community of 1.5+ crore
            investors and traders
          </p>
        </div>

        <div className="row ">
          <div className="col-7 mb-5">
            <img
              src="Photos/account_open.svg"
              style={{ width: "100%", height: "120%" }}
              alt=""
            />
          </div>
          <div className="col  " style={{ width: "30px" }}>
            <div>
              <h2 className="pl-0  mt-5">Signup now</h2>
              <div>
                <p className=" pt-3 fs-6">
                  {" "}
                  Or track your existing application
                </p>
              </div>
            </div>
            <div className="p-2"></div>
            <div className="input-group mb-4" style={{ height: "15%" }}>
              <button
                class="btn btn-outline-secondary"
                type="button"
                id="button-addon1"
              >
                +91
              </button>
              <input
                type="number"
                class="form-control"
                placeholder=""
                aria-label="Example text with button addon"
                aria-describedby="button-addon1"
              />
            </div>
            <div>
              <button
                className="btn  btn-primary btn-sm col-2 "
                style={{ width: "250px", height: "60px  " }}
              >
                Get OTP
              </button>
            </div>
            <div>
              <p className=" pt-4">
                By proceeding, you agree to the Zerodha terms & privacy policy
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row p-5 m-5">
          <h2>Investment options with Zerodha demat account</h2>
        </div>
        <div className="row p-5 m-5">
          <div className="col">
            <div className="d-flex">
              <div>
                <img src="Photos/stocks-acop.svg" alt="" />
              </div>
              <div>
                <h2>Stocks</h2>Invest in all exchange-listed securities
              </div>
            </div>
          </div>
         
          <div className="col ">
            {" "}
            <div className="d-flex">
              <div>
                <img src="Photos/mf-acop.svg" alt="" />
              </div>
              <div>
                <h2>Mutual funds</h2>Invest in all exchange-listed securities
              </div>
            </div>
          </div>
        </div>

        <div className="row p-5 m-5">
          <div className="col">
            <div className="d-flex">
              <div>
                <img src="Photos/ipo-acop.svg" alt="" />
              </div>
              <div>
                <h2>IPO</h2>Invest in commission-free direct mutual funds
              </div>
            </div>
          </div>
          
          <div className="col ">
            {" "}
            <div className="d-flex">
               <div>
                <img src="Photos/fo-acop.svg" alt="" />
              </div>
              <div>
                <h2>Futures & options</h2>Apply to the latest IPOs instantly via UPI  
              </div>
            </div>
          </div>
        </div>
        <div className="container " style={{ justifyItems: "center" }}>
          <div>
            <button
              className="btn  btn-primary btn-sm col-2 fs-5"
              style={{ width: "250px", height: "40px  " }}
            >
              Explore Investments
            </button>
          </div>
        </div>

        <div className="container p-5 ">
          <div className="row p-5 ">
            <h2>Steps to open a demat account with Zerodha</h2>
          </div>
        </div>

        <div className="row ">
          <div className="col-7 mb-5">
            <img
              src="Photos/steps-acop.svg"
              style={{ width: "100%", height: "120%" }}
              alt=""
            />
          </div>
          <div className="col " style={{ width: "30px" }}>
            <div className="pt-5">
              <h5 className="p-2 "> ① Enter the requested details</h5>
              <hr />
              <h5 className="p-2">② Complete e-sign & verification</h5>
              <hr />
              <h5 className="p-2  ">③ Start investing!</h5>
            </div>
          </div>
        </div>

        <div className='container p-5' style={{justifyContent:"center",textAlign:"center"}}>
            <div className="row p-4">
            <h2>Open  a Zerodha Account</h2>
            <p className="fs-5 p-4">Simple and intuitive apps · ₹0 for investments · ₹20 for intraday and F&O trades.
            </p>
            
            <div>
             
              <button
                className="btn  btn-primary btn-sm col-2 fs-5 "
                style={{ width: "250px", height: "40px  " }}
              >
                <Link to="/signUpForm">
                
                Signup for free
                 </Link>
              </button>
          
            </div>
              
            </div>
        </div>



      </div>
    </>
  );
}
