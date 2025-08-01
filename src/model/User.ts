import mongoose, {Schema, Document} from "mongoose";



export interface Message extends Document{
    content:string;
    createdAt: Date
}

const MessageSchema = new mongoose.Schema<Message>({
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpires: Date;
    isVerified?: boolean;
    isAcceptingMessages: boolean;
    messages: Message[];
}

const UserSchema = new mongoose.Schema<User>({
    username: {
        type: String,
        required: [true,"Username is required"],
        unique: true
    },
    email: {
        type: String,
        required: [true,"Email is required"],
        match: [/.+\@.+\..+/, "Please fill a valid email address"],
        unique: true
    },
    password: {
        type: String,
        required: [true,"Password is required"],
        minlength: [6, "Password must be at least 6 characters long"]
    },
    verifyCode: {
        type: String,
        required: [true,"Verification code is required"],// otp
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verifyCodeExpires: {
        type: Date,
        required: [true,"Verification code expiration date is required"],// otp code expire
    },
    isAcceptingMessages: {
        type: Boolean,
        default: true
    },
    messages: [MessageSchema]
});

const UserModel = (mongoose.models.User || mongoose.model<User>("User", UserSchema));
export default UserModel;

