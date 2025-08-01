import {z} from "zod";

export const verifySchema = z.object({
code: z.string().length(6,'Verfication code must be a 6 digits')// verification code like otp of 6 digit

})
