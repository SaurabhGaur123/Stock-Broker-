export default function Hero() {
  return (
    <>
      <div className="text-center p-5 m-5">
        <h1>Charges</h1>
        <p className="fs-5 text-muted">List of all charges and taxes</p>
      </div>

      <div className="container">
        <div className="row pl-3">
          <div className="col">
            <img src="Photos/pricingEquity.svg" alt="" />
            <h3>Free equity delivery</h3>
            <p className="fs-6  ">
              All equity delivery investments (NSE, BSE), are absolutely free —
              ₹ 0 brokerage.
            </p>
          </div>
          <div className="col p-4">
            <img
              style={{ width: "250px", height: "180px" }}
              src="Photos\intradayTrades.svg"
              alt=""
            />
            <h3>Intraday and F&O trades</h3>
            <p className="fs-6  ">
              Flat ₹ 20 or 0.03% (whichever is lower) per executed order on
              intraday trades across equity, currency, and commodity trades.
              Flat ₹20 on all option trades.
            </p>
          </div>
          <div className="col pl-4">
            <img
              
              src="Photos/pricingEquity.svg"
              alt=""
            />
            <h3>Free direct MF</h3>
            <p className="fs-6  ">
              All direct mutual fund investments are absolutely free — ₹ 0
              commissions & DP charges.
            </p>
          </div>
        </div>
      </div>
      <div className="container"></div>
    </>
  );
}
