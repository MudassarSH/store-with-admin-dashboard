// import React from 'react'
import {format} from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { BillboardClient } from "./components/billboard-client"

const Billboards = async ({params}) => {
    const billboards = await prismaDb.billboard.findMany({
        where: {
            storeId: params.storeId
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedBillboards = billboards.map((item)=>({
        id: item.id,
        label: item.label,
        createdAt: format(item.createdAt, "MMMM do, yyyy"),
        updatedAt: format(item.updatedAt, "MMMM do, yyyy"),
        imageUrl: item.imageUrl,
    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <BillboardClient data={formatedBillboards}/>
            </div>
        </div>
    )
}

export default Billboards