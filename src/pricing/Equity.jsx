import Brokerage from "./Brokerage";
import Charges from "./Charges";
import Hero from "./Hero";



export default function Equity({
  chargesHeading_1,
  chargesHeading_2,
  chargesHeading_3,
  chargesHeading_4,
  chargesHeading_5,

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
  horiLink_18,
  horiLink_19,
  horiLink_20,
  horiLink_21,
  horiLink_22,
  horiLink_23,
  horiLink_24,
  horiLink_25,
  horiLink_26,
  horiLink_27,
  horiLink_28,
  horiLink_29,
  horiLink_30,
}) {
  return (
    <> 
    <Hero/>
    <Brokerage/>
      <div className="container border mb-5 mt-5">
        <div className="row border p-3 ">
          <div className="col ">{chargesHeading_1}</div>
          <div className="col ">{chargesHeading_2}</div>
          <div className="col ">{chargesHeading_3}</div>
          <div className="col ">{chargesHeading_4}</div>
          <div className="col ">{chargesHeading_5}</div>
        </div>
        <div className="row  p-3  ">
          <div className="col text-muted">{horiLink_1}</div>
          <div className="col text-muted">{horiLink_2}</div>
          <div className="col text-muted">{horiLink_3}</div>
          <div className="col text-muted">{horiLink_4}</div>
          <div className="col text-muted">{horiLink_5}</div>
        </div>

        <div className="row  p-3  ">
          <div className="col text-muted">{horiLink_6}</div>
          <div className="col text-muted"> {horiLink_7}</div>
          <div className="col text-muted">{horiLink_8}</div>
          <div className="col text-muted">{horiLink_9}</div>
          <div className="col text-muted">{horiLink_10}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_11}</div>
          <div className="col text-muted"> {horiLink_12}</div>
          <div className="col text-muted">{horiLink_13}</div>
          <div className="col text-muted">{horiLink_14}</div>
          <div className="col text-muted">{horiLink_15}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_16}</div>
          <div className="col text-muted"> {horiLink_17}</div>
          <div className="col text-muted">{horiLink_18}</div>
          <div className="col text-muted">{horiLink_19}</div>
          <div className="col text-muted">{horiLink_20}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_21}</div>
          <div className="col text-muted"> {horiLink_22}</div>
          <div className="col text-muted">{horiLink_23}</div>
          <div className="col text-muted">{horiLink_24}</div>
          <div className="col text-muted">{horiLink_25}</div>
        </div>

        <div className="row  p-3     ">
          <div className="col text-muted">{horiLink_26}</div>
          <div className="col text-muted"> {horiLink_27}</div>
          <div className="col text-muted">{horiLink_28}</div>
          <div className="col text-muted">{horiLink_29}</div>
          <div className="col text-muted">{horiLink_30}</div>
        </div>
      </div>

     <Charges/>
       
    </>
  );
}
