"use client"
import { Plus } from "lucide-react"
import { useParams, useRouter } from "next/navigation"


import { Button } from "@/components/ui/button"
import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "./column"
import { ApiList } from "@/components/ui/api-list"

export const CategoryClient = ({data=[]})=>{
    const router = useRouter();
    const params = useParams();
    return (
        <>
        <div className="flex items-center justify-between">
            <Heading title={`Categories (${data.length})`}
            description="Manage product categories of your store"
            />
            <Button
             variant="secondary"
             size="sm"
             onClick={()=>router.push(`/${params.storeId}/categories/new`)}

            >
                <Plus className="mr-2 w-4 h-4"/>
                Add new category
            </Button>
        </div>
        <Separator/>
        <DataTable searchKey="name" columns={columns} data={data}/>
        <Heading title={"API"} description={"api calls for categories"}/>
        <Separator/>
        <ApiList entityName="categories" entityIdName="categoryId"/>
        </>
    )
}