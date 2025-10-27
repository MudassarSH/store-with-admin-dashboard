import { UserButton } from "@clerk/nextjs"
import {MainNav} from '@/components/MainNav'


const Navbar = () => {
    return (
        <div className="border-b border">
            <div className="flex h-10 gap-4 items-center px-4">
            <div>This is Store switcher</div>
            <MainNav className='mx-6'/>
            <div className="ml-auto flex items-center space-x-4">
                <UserButton afterSignOutUrl="/"/>
            </div>
            </div>
        </div>
    )
}

export default Navbar