import Watchlist from "./Watchlist"

import Home from "./Home"
export default function Menu(){
    return(
        <>
           <Watchlist />
                    <Home/>
                    <div className="container border" style={{position:"absolute", zIndex:"1000",left:"360px",height:"510px",width:"66.7%"}}>
                      
                    </div>
        </>
    )
}