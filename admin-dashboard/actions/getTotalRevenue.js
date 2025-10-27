import prismaDb from "@/lib/pismaDb";



export const getTotalRevenue = async (storeId='')=>{
    const paidOrders = await prismaDb.order.findMany({
        where:{
            storeId: storeId,
            isPaid: true,
        },
        include: {
            orderItems:{
                include:{
                    product: true
                }
            }
        }
    });

    const totalRevenue = paidOrders.reduce((total, order)=>{
        const orderTotal = order.orderItems.reduce((orderSum, item)=>{
            return orderSum + item.product.price.toNumber();
        },0)

        return total + orderTotal;
    }, 0)

    return totalRevenue;
}