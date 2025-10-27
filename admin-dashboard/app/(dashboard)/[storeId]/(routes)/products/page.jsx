// import React from 'react'
import {format} from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { ProductClient } from "./components/product-client"
import { formatter } from '@/lib/utils'

const Products = async ({params}) => {
    const products = await prismaDb.product.findMany({
        where: {
            storeId: params.storeId
        },
        include:{
            category: true,
            size: true,
            color: true,
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedProducts = products.map((item)=>({
        id: item.id,
        name: item.name,
        isFeatured: item.isFeatured,
        isArchived: item.isArchived,
        price: formatter.format(item.price.toNumber()),
        category: item.category.name,
        size: item.size.name,
        color: item.color.value,
        createdAt: format(item.createdAt, "MMMM d, yyyy h:mm a"),
        // updatedAt: format(item.updatedAt, "MMMM d, yyyy h:mm a"),
    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <ProductClient data={formatedProducts}/>
            </div>
        </div>
    )
}

export default Products