import { Link } from "react-router-dom"
import Hero from "./Hero"


Link

export default function Brokerage(){
    return(
        <>
       
        <div className="container mt-5">
           <div className="row">
            <div className="col-2 mx-3 border-bottom"><Link to={"/equity"} style={{color:"#387DE1"}} className="fs-3">Equity</Link></div>
            <div className="col-2 mx-3 border-bottom"><Link to={"/currency"} style={{color:"#387DE1"}}  className="fs-3 " href="">Currency</Link></div>
            <div className="col-2 border-bottom"><Link to={"/commodity"} style={{color:"#387DE1"}}  className="fs-3" href="">Commodity</Link></div>
           </div>
        </div>
        </>
    )
}