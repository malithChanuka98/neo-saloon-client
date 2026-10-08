import z from "zod";

export const UserSelfUpdateRequestSchema = z.object(
    {
        id : z.never().optional(),
        email : z.email().optional(),
        firstName : z.string().min(2).max(20).optional(),
        lastName : z.string().min(2).max(20).optional(),   
        password : z.never().optional(),
        phone : z.string().optional(),
        profileImage : z.string().optional(),
        role : z.never().optional(),
        status : z.never().optional(),
        privileged : z.never().optional()
    } 
)