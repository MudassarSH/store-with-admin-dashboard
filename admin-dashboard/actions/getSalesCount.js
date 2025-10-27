import prismaDb from "@/lib/pismaDb";



export const getSalesCount = async (storeId='')=>{
    const salesCount = await prismaDb.order.count({
        where:{
            storeId: storeId,
            isPaid: true,
        },
    });
    return salesCount;
}