// import React from 'react'
import {format} from 'date-fns'
import prismaDb from "@/lib/pismaDb"
import { OrderClient } from "./components/order-client"
import { formatter } from '@/lib/utils'

const Orders = async ({params}) => {
    const orders = await prismaDb.order.findMany({
        where: {
            storeId: params.storeId
        },
        include: {
            orderItems:{
                include:{
                    product: true
                }
            }
        },
        orderBy: {
            createdAt: "desc"
        }
    })

    const formatedOrders = orders.map((item)=>({
        id: item.id,
        phone: item.phone,
        address: item.address,
        isPaid: item.isPaid,
        products: item.orderItems.map((orderItem)=> orderItem.product.name).join(', '),
        totalPrice: formatter.format(item.orderItems.reduce((total, item)=>{
            return total + Number(item.product.price)
        }, 0)),
        createdAt: format(item.createdAt, "MMMM d, yyyy h:mm a"),
        updatedAt: format(item.updatedAt, "MMMM d, yyyy h:mm a"),
    }))
    return (
        <div className="flex flex-col ">
            <div className="flex-1 space-y-4 p-6 pt-6">
                <OrderClient data={formatedOrders}/>
            </div>
        </div>
    )
}

export default Orders