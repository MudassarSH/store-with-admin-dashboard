import prismaDb from "@/lib/pismaDb";



export const getStockCount = async (storeId='')=>{
    const stockCount = await prismaDb.product.count({
        where:{
            storeId: storeId,
            isArchived: false,
        },
    });
    return stockCount;
}