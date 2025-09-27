import ProductPage from "./ProductPage";

export default function RightSection({
  productImage,
  Description,
  productName,
  tryDemoLink,
  learnMoreLink,
}) {
  return (
    <>
      <div className="container ">
        <div className="row pl-5 ">
          <div className="col " style={{position:"relative",top:"120px"}}>
            <div className="p-2">
              <h1>{productName}</h1>
            </div>
            <div className="p-2 mt-2">{Description}</div>
            <div className="p-2 mt-2">
              
              <a className="pl-0" href="">
                {learnMoreLink}
              </a>
            </div>
        
          </div>

           


          <div className="col ml-5">
          
            <div >
           <a href=""> <img style={{width:"130%"}} src={productImage} alt="" /></a>
            </div>
          </div>
          </div>

          </div>
        
    </>
  );
}
