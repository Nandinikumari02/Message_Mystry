import {success, z} from "zod";
import UserModel from "@/src/model/User";
import { signUpSchema } from "@/src/schemas/signUpSchema";
import { usernameValidation } from "@/src/schemas/signUpSchema";
import dbConnect from "@/src/lib/dbConnect";

const UserQuerySchema = z.object({
    username : usernameValidation
})

export async function GET(request: Request) {
    await dbConnect()

    try{
        const {searchParams} =new URL(request.url)
        const queryParam = {
            username: searchParams.get('username')
        }
        // validation with zod 
        const result = UserQuerySchema.safeParse(queryParam)
        console.log(result)
      if(!result.success) {
        const usernameErrors = result.error.format().username?._errors || []
        return Response.json({
            success:false,
            message : usernameErrors?.length >0 ? usernameErrors.join(','): 'Invalid query parameters',
        }, {status:400})
      }
        const {username} = result.data

      const existingVerifiedUsername = await UserModel.findOne({username, isVerified:true})

       if(existingVerifiedUsername){
            return Response.json({
                success:false,
                message: " Username is already taken"
            },{status:400})
       }
         return Response.json({
                success:true,
                message: " Username is unique"
            },{status:400})
            
    }catch(error){
        console.error("error in printing error" , error)
        return Response.json(
            {
            success:false,
            message : "error checking username"
        }, {status: 500})
    }
}