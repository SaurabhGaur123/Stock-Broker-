
import  "./AboutPage.css"

export default function Hero() {
  return (
    <>
   <div className="container" >
        <div className=" fs-2 b m-5 p-5" style={{ color: "#424242" }}>
          We pioneered the discount broking model in India. Now, we are breaking
          ground with our technology.
        </div>
      </div>
      <div className="container " style={{ color: "#424242",fontSize:"16px" }} >
        <div className="row">
          <div className="col">
            <div className="p-2">
              We kick-started operations on the 15th of August, 2010 with the
              goal of breaking all barriers that traders and investors face in
              India in terms of cost, support, and technology. We named the
              company Zerodha, a combination of Zero and "Rodha", the Sanskrit
              word for barrier.
            </div>
            <div className="p-2">
              Today, our disruptive pricing models and in-house technology have
              made us the biggest stock broker in India.
            </div>
            <div className="p-2">
              Over 1+ Crore clients place millions of orders every day through
              our powerful ecosystem of investment platforms, contributing over
              15% of all Indian retail trading volumes
            </div>
          </div>
          <div className="col">
            <div className="p-2">
              In addition, we run a number of popular open online educational
              and community initiatives to empower retail traders and investors.
            </div>
            <div className="p-2">
              <a  href="#">RainMatter</a>, our fintech fund and incubator, has invested in
              several fintech startups with the goal of growing the Indian
              capital markets.
            </div>
            <div className="p-2">
              And yet, we are always up to something new every day. Catch up on
              the latest updates on our <a  href="#"> blog </a>or see what the media is <a   href="#"> saying
              about us.</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

    

