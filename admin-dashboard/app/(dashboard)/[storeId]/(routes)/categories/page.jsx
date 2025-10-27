// import React from 'react'
import { format } from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { CategoryClient } from "./components/category-client"

const Categories = async ({ params }) => {
    const categories = await prismaDb.category.findMany({
        where: {
            storeId: params.storeId
        },
        include:{
            billboard: true,
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedCategories = categories.map((item) => ({
        id: item.id,
        name: item.name,
        billboardLabel: item.billboard.label,
        createdAt: format(item.createdAt, "MMMM do, yyyy"),
        updatedAt: format(item.updatedAt, "MMMM do, yyyy"),

    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <CategoryClient data={formatedCategories} />
            </div>
        </div>
    )
}

export default Categories