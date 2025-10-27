import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import prismaDb from '../../../lib/pismaDb';
import Navbar from '@/components/Navbar'

export default async function DashboardLayout({children, params}){
    const {userId} = auth();

    if(!userId){
        console.log("No Id")
        redirect('/sign-in')
    }

    const store = await prismaDb.store.findFirst({
        where:{
            id: params.storeId,
            userId: userId
        }
    })
    if(!store){
        console.log("No store found")
        redirect('/')
    }

    return(
        <>
        <Navbar/>
        {children}
        </>
    )
}