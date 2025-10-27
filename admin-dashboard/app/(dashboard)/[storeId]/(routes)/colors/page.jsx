// import React from 'react'
import {format} from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { ColorClient } from "./components/color-client"

const Colors = async ({params}) => {
    const colors = await prismaDb.color.findMany({
        where: {
            storeId: params.storeId
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedColors = colors.map((item)=>({
        id: item.id,
        name: item.name,
        value: item.value,
        createdAt: format(item.createdAt, "MMMM do, yyyy"),
        updatedAt: format(item.updatedAt, "MMMM do, yyyy"),
    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <ColorClient data={formatedColors}/>
            </div>
        </div>
    )
}

export default Colors