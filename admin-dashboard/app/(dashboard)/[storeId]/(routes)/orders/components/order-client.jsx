"use client"



import { Heading } from "@/components/ui/heading"
import { Separator } from "@/components/ui/separator"
import { DataTable } from "@/components/ui/data-table"
import { columns } from "./column"

export const OrderClient = ({data=[]})=>{

    return (
        <>
        <div className="flex items-center justify-between">
            <Heading title={`Orders (${data.length})`}
            description="Manage orders of your store"
            />

        </div>
        <Separator/>
        <DataTable searchKey="products" columns={columns} data={data}/>
        </>
    )
}