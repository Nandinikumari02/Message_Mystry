import {resend} from "../lib/resend";
import VerificationEmail from "../../emails/VerificationEmail";
import { ApiReponse } from "../types/ApiResponse";

export async function sendVerificationEmail(
   email:string,
   username: string,
   verifyCode: string
): Promise<ApiReponse> {
    try{
    await resend.emails.send({
       from: '<mystrymessage@resend.dev>',
       to: email,
       subject: ' MystryMessage | Verification Code',
       react: VerificationEmail({username , otp: verifyCode}),
    });
     return{ success: true ,message:'Message is sent'}

    } catch(emailError) {
        console.error( "Error sending verification email", emailError)
        return{ success: false ,message:'Failed to send meessages'}

    }
}