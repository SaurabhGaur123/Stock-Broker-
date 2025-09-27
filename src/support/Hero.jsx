export default function Hero() {
  return (
    <>
      <div
        className="mb-5"
        style={{ backgroundColor: "#387ED1", color: "white", height: "450px" }}
      >
        <div className="row ml-5">
          <div className="col m-4 ">
            <h5 className=" mt-4 fs-4 ">Support Portal</h5>
            <h5 className="mt-5 fs-4">
              Search for an answer or browse help topics to create a ticket
            </h5>
            <input
              className="mt-5"
              style={{ width: "500px", height: "60px" }}
              type="text"
              placeholder="Eg:how do i activate  F&O ,why  is my  order  getting rejected...     🔍︎ "
            />
            <div className="mt-5">
              <a className="p-2" href="">
                Track account opening →
              </a>
              <a className="p-2" href="">
                Track segment activation →
              </a>
              <a className="p-2" href="">
                {" "}
                Intraday margins →{" "}
              </a>
            </div>
            <div className="mt-2">
              {" "}
              <a className="p-2" href="">
                {" "}
                Kite user manual →
              </a>
            </div>
          </div>

          <div className="col-5">
            <div className="mt-5">
              {" "}
              <a className="mt-5" href="">
                <h5 className="fs-4">Track tickets</h5>
              </a>
            </div>
            <div className="mt-5">
              {" "}
              <h5>Featured</h5>
            </div>

            <div className="mt-4">
              <a href="">
                1.Change in expiry day of NSE derivative contracts from April
                04, 2025 [Withheld]
              </a>
            </div>
            <div className="mt-4">
              <a href="">
                2.Change in mutual fund settlement cycle due to settlement
                holiday on account of Annual Bank closing (April 01, 2025)
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <h4 className="text-muted ">
          To create a ticket, select a relevant topic
        </h4>
      </div>

     

 
     

        
        



    </>
  );
}
