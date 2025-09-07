import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
export const authMiddleware = (req : Request,res :Response, next :NextFunction) =>{
    const headers = req.headers.authorization;
    const token = headers?.split(" ")?.[1];

    if(!token){
        res.status(403).json({
            message: "Missing token"
        })
        return
    }

    try{
        const {userId} = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
        if(userId){
          req.userId = userId;
        }
        next()
    }catch{
        res.status(403).json({
            message : "Token malformed"
        })
        return
    }
}