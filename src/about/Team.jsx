import "./AboutPage.css";

export default function Team() {
  return (
    <>
      <div className="container m-5">
        <div style={{ textAlign: "center" }}>
          <h2>People</h2>
        </div>
        <div className="row p-5">
          <div className="col ">
            <img src="Photos/nithinKamath.jpg" alt="" style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}} />
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Nithin Kamath
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
              Founder,CEO
            </div>
          </div>

          <div className="col">
            <div className="p-2 ">
              Nithin bootstrapped and founded Zerodha in 2010 to overcome the
              hurdles he faced during his decade long stint as a trader. Today,
              Zerodha has changed the landscape of the Indian broking industry.
            </div>
            <div className="p-2">
              He is a member of the SEBI Secondary Market Advisory Committee
              (SMAC) and the Market Data Advisory Committee (MDAC).
            </div>
            <div className="p-2">Playing basketball is his zen.</div>
            <div className="p-2">
              Connect on <a href="#">Homepage</a> / <a href="#"> TradingQnA</a>{" "}
              / <a href="#">Twitter</a>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="row">
          <div className="col">
            <img src="/Photos/Nikhil.jpg" alt="" style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}} />
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Nikhil Kamath
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
             Co-Founder & CFO
            </div>
          </div>
          <div className="col">
            <img src="/Photos/Kailash.jpg" alt="" style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}} />
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Dr. Kailash Nadh
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
              CTO
            </div>
          </div>
          <div className="col">
            <img src="/Photos/Venu.jpg" alt="" style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}}/>
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Venu Madhav
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
            COO
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <img src="/Photos/Hanan.jpg" alt="" style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}} />
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Hanan Delvi
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
            CCO
            </div>
          </div>
          <div className="col">
            <img src="/Photos/Seema.jpg" alt=""style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}} />
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Seema Patil
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
          Director
            </div>
          </div>
          <div className="col">
            <img src="/Photos/karthik.jpg" alt=""  style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}}/>
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
              Karthik Rangappa
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
             Chief of Education 
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col">
            <img src="/Photos/Austin.jpg" alt=""  style={{borderRadius:"50%",width:"70%",
position:"relative",
left:"14%"}}/>
            <div
              style={{
                textAlign: "center",
                fontSize: "20px",
                position: "relative",
              }}
              className="p-2 m-2 "
            >
             Austin Prakesh
            </div>
            <div
              style={{
                textAlign: "center",
                fontSize: "14px",
                position: "relative",
              }}
              className="p-2 m-2 text-muted"
            >
              Director Strategy
            </div>
          </div>
          <div className="col"></div>
          <div className="col"></div>
        </div>
      </div>
    </>
  );
}
