import Brokerage from "./Brokerage";
import Hero from "./Hero";
import Charges from "./Charges";


export default function Currency({chargesHeading_1,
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
  horiLink_10,
  horiLink_11,
  horiLink_12,
  horiLink_13,
  horiLink_14,
  horiLink_15,
  horiLink_16,
  horiLink_17,
  horiLink_18,} ) {
  return (
    <>
      <Hero />
      <Brokerage />
      
      <div className="container border mb-5 mt-5">
        
        <div className="row border p-3 ">
          <div className="col ">{chargesHeading_1}</div>
          <div className="col ">{chargesHeading_2}</div>
          <div className="col ">{chargesHeading_3}</div>
        </div>
        <div className="row  p-3  ">
          <div className="col text-muted">{horiLink_1}</div>
          <div className="col text-muted">{horiLink_2}</div>
          <div className="col text-muted" >{horiLink_3}</div>
        </div>

        <div className="row  p-3  ">
          <div className="col text-muted">{horiLink_4}</div>
          <div className="col text-muted"> {horiLink_5}</div>
          <div className="col text-muted">{horiLink_6}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_7}</div>
          <div className="col text-muted"> {horiLink_8}</div>
          <div className="col text-muted">{horiLink_9}</div>
        </div>
        
        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_10}</div>
          <div className="col text-muted"> {horiLink_11}</div>
          <div className="col text-muted">{horiLink_12}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_13}</div>
          <div className="col text-muted"> {horiLink_14}</div>
          <div className="col text-muted">{horiLink_15}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_16}</div>
          <div className="col text-muted"> {horiLink_17}</div>
          <div className="col text-muted">{horiLink_18}</div>
        </div>


      </div>
       
     <Charges/>
    </>
  );
}
