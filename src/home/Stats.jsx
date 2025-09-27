import React from "react";

export default function Stats() {
  return (
    <div className="container p-5">
      <div className="row ">
        <div className="col-6 ">
          <h2 className="mb-4">Trust with confidence</h2>
          <h4>Customer-first always</h4>
          <p>
            That's why 1.5+ crore customers trust Zerodha with ₹4.5+ lakh crores
            of equity investments and contribute to 15% of daily retail exchange
            volumes in India.
          </p>
          <h4>No spam or gimmicks</h4>
          <p>
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like.
          </p>
          <h4>The Zerodha universe</h4>
          <p>
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
          <h4>Do better with money</h4>
          <p>
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
        <div className="col-6 mt-5 " >
            <img src="Photos/ecosystem.png" alt="ecosystem" style={{width:"100%"}} />
           <div className="row m-2 ">
            <div className="col"><a href="">Explore our product → </a></div>
            <div className="col"> <a href="">Try Kite demo →</a></div>
           
            </div>
        </div>
      </div>
    </div>
  );
}
