import {Oauth2Client} from "google-auth-library";
import dotenv from "dotenv";
dotenv.config();

const client = new Oauth2Client(process.env.GOOGLE_CLIENT_ID);

export const verifyToken = async (req,res,next) =>{
    const authHeader = req.headers.authorization;

    if(!authHeader?.startsWith("Bearer ")){
        return res.status(401).json({message: "No token provied"});
    }
    
    const token = authHeader.split(" ")[1];

    try{
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience : process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        req.user = payload;
        next();
    }
    catch(err){
        console.log("Token verification failed :" , err);
        res.status(401).json({message:"Invalid Token or Expired Token"});
    }
};