import { Link } from "react-router-dom"
import Watchlist from "./Watchlist"

export default function Home(){
    return(
        <>
         
            
            <Watchlist/>     
                <div className="col-8 border mt-2" style={{height:"",position:"relative",left:"360px", zIndex:"1000"}}>
                <div className="row m-1 p-2 border  ">
        <div className="col-2  ">
     <Link to="/home" className=""><img src="Photos/kite-logo.svg" style={{width:"30px"}} alt="" /> </Link>
      </div>
        <div className="col-10   d-flex" style={{color:"black",fontSize:"13px"}}>
            <div className="col mx-3 "> <Link to="/dashboard" className='text-muted '>Dashboard</Link> </div>
            <div className="col mx-3"> <Link to="/orders" className='text-muted'>Orders</Link> </div>
            <div className="col mx-3"> <Link to="/holdings"className='text-muted'>Holdings</Link> </div>
            <div className="col mx-3"> <Link to="/positions"className='text-muted'>Postitions </Link> </div>
            <div className="col mx-3"> <Link to="/funds"className='text-muted'>Funds</Link> </div>
            <div className="col mx-3"> <Link to="/apps"className='text-muted'>Apps</Link> </div>
            
            <div className="col mx-3 ">UserID</div>
        </div>
     
        
    </div>
                </div>
            
        
       
        </>
    )
}