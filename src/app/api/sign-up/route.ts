import { sendVerificationEmail } from "@/src/helpers/sendVerificationEmail";
import dbConnect from "@/src/lib/dbConnect";
import UserModel from "@/src/model/User";
import bcrypt from "bcryptjs";
import { trusted } from "mongoose";
import { success } from "zod";

export async function POST(request: Request){
    await dbConnect()

    try{
        const {username , email, password} = await request.json()
        const existingUserVerifiedUsername = await UserModel.
        findOne({
            username,
            isVerified: true
        })
        if(existingUserVerifiedUsername) {
            return Response.json({
                sucess:false,
                message:"Username is already taken"
            }, {status: 400})
        }

        const existingUserByEmail = await UserModel
        .findOne({email})

        const verifyCode =Math.floor(1000000 + Math.random()* 9000000).toString()

        let hasedPassword: string;
        let expiryDate: Date;

        if(existingUserByEmail){
         if(existingUserByEmail.isVerified){
            return Response.json({
            success:false,
            message: "User already exist with this email"
        }, { status: 400})
         } else {
            const hasedPassword = await bcrypt.hash(password,10)
            existingUserByEmail.password = hasedPassword;
            existingUserByEmail.verifyCode = verifyCode;
            existingUserByEmail.expiryDate = new Date(Date.now() + 3600000)
            await existingUserByEmail.save()
         }
        }else{
            const hasedPassword = await bcrypt.hash(password, 10)
            const expiryDate = new Date()
             expiryDate.setHours(expiryDate.getHours() +1)
        
     const newUser = new UserModel({
            username,                                                             
            email,
            password: hasedPassword ,
            verifyCode,
            verifyCodeExpires: expiryDate,
            isVerified: false,
            isAcceptingMessages: true,
            messages:[],
      })
      await newUser.save()
    }
      //send verification email
      const emailResponse = await sendVerificationEmail(
        email,
        username,
        verifyCode
      )
       
      if(!emailResponse.success){
        return Response.json({
            success:false,
            message: emailResponse.message
        }, { status: 500})
      }

       return Response.json({
            success:true,
            message: "User registered successfully.Please verify my email"
        }, { status: 201})


    }catch(error){
    console.error('Error registering user', error)
    return Response.json(
        {
            success:false,
            message:" Error in registering User"
        },
        { 
            status: 500
        }
    )
    }
}
    












































