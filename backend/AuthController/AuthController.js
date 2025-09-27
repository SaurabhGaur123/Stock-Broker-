const { UserModel } = require("../model/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {
  try {
    const { name, password, email } = req.body;

    const userInfo = await UserModel.findOne({ name});

    if (userInfo) {
      return res.status(400).json({ msg: "user already exists " });
 
     
    } 
      const hashPass = await bcrypt.hash(password, 10);
      const newUser = await new UserModel({ name, password: hashPass, email });
      await newUser.save();
      return res.status(201).json({
        msg: "Created new account",
      });
   
  } catch (error) {
   console.log(error);
  }
};

const login = async (req, res) => {
  try {
    const { name, password } = req.body;
    const userInfo = await UserModel.findOne({ name });

    if (!userInfo) {
      return res.status(400).json({
        msg: "Password or email is incorrect",
      });
    }

    const isMatch = await bcrypt.compare(password, userInfo.password);

    if (!isMatch) {
      return res.status(400).json({
        msg: "Password or email is incorrect",
      });
    }

    const token = jwt.sign(
      { _id: userInfo._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );



    return res.status(201).json({
      msg: `Welcome ${userInfo.name}`,
      token,
      user: {
        id: userInfo._id,
        name: userInfo.name,
        email: userInfo.email,
      },
    });

  } catch (error) {
    console.error(error);
    if (res.headersSent) return;
    return res.status(500).json({
      msg: "Server error occurred",
      error: error.message,
    });
  }
};


const kite = async (req,res)=>{

  const {email}=req.body;
  try {
    const user=await UserModel.findOne({email});
    console.log(`on click ${user}`);


    const response=user.isSubscribed;
    

    if(!user){
      return res.status(404).json({
        msg:"User does not exits "
      })
   }
   return res.status(201).json({
    isSubscribed:response,
   })
  } catch (error) {
    console.log(error);
    
  }
}





module.exports = { signup, login,kite };
