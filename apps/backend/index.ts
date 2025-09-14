import express, { json } from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import { isExpression } from "typescript";
import { prismaClient } from "db/clients";
import { authMiddleware } from "./middleware";
import {SignupSchema} from "common/inputs";
const app = express();

app.use(cors());
app.use(json());

app.use("/admin" , adminRoute);
app.use("/users" , userRoute);
app.post("/signin" , async(req,res)=>{
  const {success , data } =SignupSchema.safeParse(req.body);
  if(!success){
    console.log(data)
    res.status(404).json({
        message :"Incorrect credentials",
        
    })
    return
  }

  const email = data.email;
  const password = data.password;

  const user = await prismaClient.user.findFirst({
    where: {
        email : email
    }
  })
  if (!user){
     res.status(404).json({
        message :"USER NOT FOUND"
    })
    return
  }

  if(user.password != password){
      res.status(404).json({
        message :"Password incorrect"
    })
    return
  }

  const token = jwt.sign({
    userId : user.id
  },process.env.JWT_SECRET!);
  res.json({
    token

  })
});

app.get("/calender/:courseId" ,authMiddleware ,async(req , res) =>{
   const courseId = req.params.courseId;
   const course = await prismaClient.course.findFirst({
    where :{
        id: courseId
    }
   })

   const purchase = await prismaClient.purchases.findFirst({
    where :{
        userId :req.userId,
        courseId : courseId
    }
   })

   if(!course){
     res.status(411).json({
        message:"Course id not found"
     })
    return
   }

   if(!purchase){
    console.log(purchase);
     res.status(411).json({
        message:"Not a valid puchase "
     })
    return
   }

   res.json({
    id:courseId,
    calenderId : course.calenderNotionId
   })
})


app.listen(process.env.PORT || 3000);