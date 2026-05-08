import jwt from "jsonwebtoken";

const userCheck = (req,res,next) => {
    const { id } = req.params
    try {
        const token = req.headers?.authorization?.split(" ")[1] || req.cookies.token;
        if(!token){
            res.json({
                status : false,
                message: 'Token not found'
            })
        }
        const decoded = jwt.verify(token,process.env.TOKEN_KEY)
        if(decoded.id == id){
            next()
        }
        else{
            res.json({
                status : false,
                message: 'Invalid token'
            })
        }
        console.log(decoded.id == id);
        
    } catch (error) {
        res.json({
            status : false,
            message: error.message
        })
    }
}

export {userCheck}