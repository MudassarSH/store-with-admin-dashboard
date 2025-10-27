"use client"
import { Plus } from "lucide-react"
import { useParams, useRouter } from "next/navigation"


import { Button } from "@/components/ui/button"
import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "./column"
import { ApiList } from "@/components/ui/api-list"

export const BillboardClient = ({data=[]})=>{
    const router = useRouter();
    const params = useParams();
    return (
        <>
        <div className="flex items-center justify-between">
            <Heading title={`Billboards (${data.length})`}
            description="Manage billboards for your store"
            />
            <Button
             variant="secondary"
             size="sm"
             onClick={()=>router.push(`/${params.storeId}/billboards/new`)}

            >
                <Plus className="mr-2 w-4 h-4"/>
                Add new billboard
            </Button>
        </div>
        <Separator/>
        <DataTable searchKey="label" columns={columns} data={data}/>
        <Heading title={"API"} description={"api calls for billboards"}/>
        <Separator/>
        <ApiList entityName="billboards" entityIdName="billboardId"/>
        </>
    )
}