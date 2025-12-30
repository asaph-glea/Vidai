import {mutation} from "@/convex/_generated/server";
import {v} from "convex/values";

export const CreateNewUser = mutation({
    args:{
        name:v.string(),
        email: v.string(),
        imageUrl: v.string(),
    }, handler:async(ctx, args)=>{
        //if User Exists
        const user = await ctx.db.query('UserTable')
                .filter(q=>q.eq(q.field('email'),args.email)).collect();

        if(user?.length===0)
        {
            const data = {
                name:args.name,
                email:args.email,
                imageUrl: args?.imageUrl,
                credits:3
            }
            const result = await ctx.db.insert('UserTable',{
               ...data,
            })

            return {
                ...data,
                result
                // _id:result._id
            }
        }
        return user[0];
    }
})