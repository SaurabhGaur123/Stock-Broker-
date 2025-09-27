import ProductPage from "./ProductPage";

export default function LeftSection({
  productImage,
  Description,
  productName,
  tryDemoLink,
  learnMoreLink,
  googleplayImg,
  appleImg, 
}) {
  return (
    <>
      <div className="container mt-5">
        <div className="row ml-5">
          <div className="col p-2">
            <a href=""><img src={productImage} style={{width:"160%",height:""}} alt="" />
            </a>
          </div>
          
          <div className="col"></div>
          <div className="col  ">
            <div className="p-2"><h1>{productName}</h1></div>
            <div className="p-2">{Description}</div>
            <div className="p-2 ">
              <a  href="">{tryDemoLink}</a>
              <a className="p-5" href="">{learnMoreLink}</a>
            </div>
          
            <div className="p-2">
             <a href=""> <img className="p-2" src={googleplayImg} alt="" />
              <img src={appleImg} alt="" />
              </a>  
            </div>
         
          </div>
        </div>
      </div>
    </>
  );
}
