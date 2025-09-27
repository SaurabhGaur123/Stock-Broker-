const router=require('express').Router();
const {singUpValidation,loginValidation}=require('../middleware/loginValidation');
const {signup,login,kite}=require('../AuthController/AuthController');




router.post("/signup",singUpValidation,signup);
router.post ("/login",loginValidation,login);
router.post ("/check-kite-sub",kite);





module.exports=router;