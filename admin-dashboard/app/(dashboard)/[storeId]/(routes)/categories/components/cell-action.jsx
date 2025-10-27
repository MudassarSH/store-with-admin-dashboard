"use client"

import { AlertModal } from "@/components/modals/alert-modal"
import { Button } from "@/components/ui/button"
import { DropdownMenuTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuItem } from "@/components/ui/dropdown-menu"
import axios from "axios"
import { Copy, Edit, MoreHorizontal, Trash2 } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useState } from "react"
import toast from "react-hot-toast"
// import {  } from "@radix-ui/react-dropdown-menu"

export const CellAction = ({data})=>{
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const params = useParams();

    const onCopy = (id="")=>{
        navigator.clipboard.writeText(id)
        toast.success("Category ID copied to clipboard!")
    }

    const onDelete = async () => {
        try {
            setLoading(true)
            await axios.delete(`/api/${params.storeId}/categories/${data.id}`)
            router.refresh();
            // router.push(`/${params.storeId}/billboards`)
            toast.success("Category Removed Successfully")
        } catch (error) {
            toast.error("Something Went Wrong: " + (error.message || "Unknown error"))
        } finally {
            setLoading(false)
        }
    }

    return(
        <>
        <AlertModal isOpen={open} loading={loading} key={data.id} onClose={()=> setOpen(false)} onConfirm={onDelete}/>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="p-4">
                    <span className="sr-only">Open Menu</span>
                    <MoreHorizontal className="h-4 w-4"/>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                    Actions
                </DropdownMenuLabel>
                <DropdownMenuItem onClick={()=>onCopy(data.id)}>
                    <Copy className="w-4 h-4 mr-2"/>
                    Copy ID
                </DropdownMenuItem>
                <DropdownMenuItem disabled={loading} onClick={()=> router.push(`/${params.storeId}/categories/${data.id}`)}>
                    <Edit className="w-4 h-4 mr-2"/>
                    Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={()=>setOpen(true)}>
                    <Trash2 className="w-4 h-4 mr-2"/>
                    Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>

        </>
    )
}