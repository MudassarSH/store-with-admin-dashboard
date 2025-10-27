// import React from 'react'
import {format} from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { SizeClient } from "./components/size-client"

const Sizes = async ({params}) => {
    const sizes = await prismaDb.size.findMany({
        where: {
            storeId: params.storeId
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedSizes = sizes.map((item)=>({
        id: item.id,
        name: item.name,
        value: item.value,
        createdAt: format(item.createdAt, "MMMM do, yyyy"),
        updatedAt: format(item.updatedAt, "MMMM do, yyyy"),
    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <SizeClient data={formatedSizes}/>
            </div>
        </div>
    )
}

export default Sizes