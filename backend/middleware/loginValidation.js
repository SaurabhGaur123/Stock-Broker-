

const joi=require('joi')

const singUpValidation = (req,res,next)=>{
const schema=joi.object({
    name:joi.string().min(3).max(30).required(),
    password:joi.string().min(6).max(10).required(),
    email:joi.string().email().required()
})
 const {error}=schema.validate(req.body);
    if(error){
        res.status(400).json({
            msg:"Bad Request",error
        })
    }
next()
}

const loginValidation=(req,res,next)=>{
const schema=joi.object({
    name:joi.string().required(),
    email:joi.string().required(),
    password : joi.string().required()
})
 const {error}=schema.validate(req.body);
    if(error){
        res.status(400).json({
            msg:"Bad Request",error
        })
    }
next()
}




module.exports={singUpValidation,loginValidation};