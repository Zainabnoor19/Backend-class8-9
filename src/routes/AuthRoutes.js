import express from "express"
import { registerUser,fetchData,fetchUser, updateUser, deleteUser, loginUser, logout } from "../controllers/AuthControllers.js"
import { userCheck } from "../middlewares/Authmiddleware.js"

const authroute = express.Router()

authroute.post('/user',registerUser)
authroute.get('/getdata',fetchData)
authroute.get('/user/:id',userCheck,fetchUser)
authroute.put('/user/:id',updateUser)
authroute.delete('/user/:id',deleteUser)
authroute.post('/login',loginUser)
authroute.get('/logout',logout)


export default authroute