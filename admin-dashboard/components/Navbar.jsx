import { UserButton } from "@clerk/nextjs"
import {MainNav} from '@/components/MainNav'
import StoreSwitcher from "@/components/store-switcher"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import prismaDb from "@/lib/pismaDb"
import { ThemeModeToggle } from "./theme-icon"


const Navbar = async () => {
    const {userId} = auth();
    if(!userId){
        console.log("No User")
        redirect('/sign-in')
    }
    const stores = await prismaDb.store.findMany({
        where:{
            userId: userId,
        }
    })
    return (
        <div className="border-b border">
            <div className="flex h-16 gap-6 items-center px-4">
            <StoreSwitcher items={stores}/>
            <MainNav className='mx-6'/>
            <div className="ml-auto flex items-center space-x-4">
                <UserButton afterSwitchSessionUrl="/"/>
            </div>
            <ThemeModeToggle/>
            </div>
        </div>
    )
}

export default Navbar