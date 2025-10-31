import User from "../models/user";
import jwt from "jsonwebtoken"

export const handleLogin = async(req,res) =>{
    const {sub, email, name} = req.user;

    try{
        let user = await User.findOne({googleId: sub});
        let isNewUser = false;

        if(!user){
            user= await User.create({googleId: sub, email, name});
            isNewUser = true;

        }

        const token = jwt.sign(
        {
            userId : user._id,
            email: user.email,
            googleId  : user.googleId
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d'}
        );

        res.status(isNewUser? 201 : 200).json({
            message: isNewUser? "New user created Successfully" : "Authenticated Successfully",
            token,
            user: {
                id: user._id,
                email:user.email,
                name: user.name
            } 
        
        });
    
    }catch(err){
        console.log(err);
        res.status(500).json({message: "Server Error"});
    }
};
