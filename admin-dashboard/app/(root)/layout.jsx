// import { auth } from "@clerk/nextjs
import {auth} from "@clerk/nextjs/server"
import { redirect } from "next/navigation";
import prismaDb from "../../lib/pismaDb";

export default async function SetupLayout({children}){

    const {userId} = auth();
    if(!userId){
        console.log("No User")
        redirect('/sign-in')
    }

    const store = await prismaDb.store.findFirst({
        where:{
            userId: userId,
        }
    })

    if(store){
        redirect(`/${store.id}`)
    }

    return(
        <>
        {children}
        </>
    )
}