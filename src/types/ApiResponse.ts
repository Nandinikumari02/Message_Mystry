// import {Message} from "@/model/User";
// If you need Message, update the path below to the correct location, e.g.:
import { Message } from "../model/User";
// Or remove the import if Message is not used in this file.

export interface ApiReponse {
    success:boolean;
    message: string;
    isAcceptingMessages? : boolean
    messages?: Array<Message>
}