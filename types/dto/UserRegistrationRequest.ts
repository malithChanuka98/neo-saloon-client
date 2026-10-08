import {z} from "zod";

const UserRegistrationRequestSchema = z.object(
    {
        email : z.email(),
        firstName : z.string().min(2).max(20),
        lastName : z.string().min(2).max(20),   
        password : z.string().min(6).max(20),
        privileged : z.never().optional(),
        phone : z.string().optional()

    }
)

export type UserRegistrationRequest = z.infer<typeof UserRegistrationRequestSchema>

export {UserRegistrationRequestSchema}