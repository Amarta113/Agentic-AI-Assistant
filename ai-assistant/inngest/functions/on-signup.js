import {Inngest} from "inngest";
import User from "../../models/User.js";
import { NonRetriableError } from "inngest";

export const onUserSignup = inngest.createFunction(
    {id: "on-user-signup", retries: 3},
    {event: "user/signup"},
    async({event, step}) => {
        try{
            const {email} = event.data
            const user = await step.run("get-user-email", async() => {
               const userObject =  await User.findOne({email})
               if (!userObject){
                throw new NonRetriableError("User not found in database")
               }
               return userObject
            })

            await step.run("send-welcome-email", async() => {
                const subject = `Welcome to the app`
                const message = `Hi, 
                \n\n
                Thanks for signing up to our app. We're excited to have you on board! If you have any questions or need assistance, feel free to reach out to our support team.`
                await sendMail(user.email, subject, message)
            })
            return {success: true}

        } catch(error){
            console.error("Error running step", error.message)
            return {success: false}
        }
    }
)