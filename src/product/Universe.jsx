export default function Universe() {
  return (
    <>
      <h5 className="p-5 m-5 text-center text-muted">
        Want to know more about our technology stack? Check out the{" "}
        <a className="fs-5"> Zerodha.tech</a> blog.
      </h5>
      <h2 className="text-center text-muted p-4">The Zerodha Universe</h2>
      <p className="text-muted text-center fs-5">
        Extend your trading and investment experience even further with our
        partner platforms
      </p>
      <div className="container pt-5">
        <div className="row ">
          <div className="col">
            <a href="" className="text-muted">
              {" "}
              <img
                style={{ width: "70%" }}
                src="Photos/zerodhaFundhouse.png"
                alt=""
              />
              <div className="p-3" style={{ color: "#9B9B9B" }}>
                Our asset management venture that is creating simple and
                transparent index funds to help you save for your goals.
              </div>
            </a>
          </div>
          <div className="col  ">
            {" "}
            <a className="text-muted" href="">
              {" "}
              <img
                style={{ width: "80%" }}
                src="Photos/sensibullLogo.svg"
                alt=""
              />
              <div className="p-4" style={{ color: "#9B9B9B" }}>
                Options trading platform that lets you create strategies,
                analyze positions, and examine data points like open interest,
                FII/DII, and more.
              </div>
            </a>
          </div>
          <div className="col">
            {" "}
            <a className="text-muted" href="">
              {" "}
              <img style={{ width: "50%" }} src="Photos/tijori.svg" alt="" />
              <div className="p-2" style={{ color: "#9B9B9B" }}>
                Investment research platform that offers detailed insights on
                stocks, sectors, supply chains, and more.
              </div>
            </a>
          </div>
          <div className="container pt-5">
            <div className="row ">
              <div className="col">
                <a className="text-muted" href="">
                  {" "}
                  <img
                    style={{ width: "50%" }}
                    src="Photos/streakLogo.png"
                    alt=""
                  />
                  <div className="p-3" style={{ color: "#9B9B9B" }}>
                    Systematic trading platform that allows you to create and
                    backtest strategies without coding.
                  </div>
                </a>
              </div>
              <div className="col">
                <a className="text-muted" href="">
                  {" "}
                  <img
                    style={{ width: "60%" }}
                    src="Photos/smallcaseLogo.png"
                    alt=""
                  />
                  <div className="p-3 " style={{ color: "#9B9B9B" }}>
                    Thematic investing platform that helps you invest in
                    diversified baskets of stocks on ETFs.
                  </div>
                </a>
              </div>
              <div className="col">
                {" "}
                <a className="text-muted" href="">
                  {" "}
                  <img
                    style={{ width: "45%" }}
                    src="Photos/dittoLogo.png"
                    alt=""
                  />
                  <div className="p-2" style={{ color: "#9B9B9B" }}>
                    Personalized advice on life and health insurance. No spam
                    and no mis-selling.
                  </div>
                </a>
              </div>
              <div className="text-center p-5 mb-5">
                <button
                  className="btn  btn-primary btn-sm col-2 fs-5  "
                  style={{ width: "250px", height: "40px  " }}
                >
                  Signup for free
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
