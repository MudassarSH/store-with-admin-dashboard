import prismaDb from "@/lib/pismaDb";
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation";
import { NextResponse } from "next/server"

export async function PATCH(req, { params }) {
    try {
        const { userId } = auth();
        const body = await req.json();
        console.log('Received body:', body);
        const {
            name,
            price,
            categoryId,
            sizeId,
            colorId,
            images,
            isFeatured,
            isArchived,
        } = body
        if (!userId) {
            return new NextResponse("Unauthenticated!", { status: 401 })
        }
        if (!name) {
            return new NextResponse("Product Name is required", { status: 400 });
        }
        if (!price) {
            return new NextResponse("Product price is required", { status: 400 });
        }
        if (!categoryId) {
            return new NextResponse("Please select a category!", { status: 400 });
        }
        if (!sizeId) {
            return new NextResponse("Please select a size!", { status: 400 });
        }
        if (!colorId) {
            return new NextResponse("Please select a color!", { status: 400 });
        }
        if (!images || !images.length) {
            return new NextResponse("Product images are required", { status: 400 });
        }
        if (!params.productId) {
            return new NextResponse("Required Product is Missing!", { status: 400 })
        }
        const storeByUserId = await prismaDb.store.findFirst({
            where: {
                id: params.storeId,
                userId: userId,
            }
        })
        if (!storeByUserId) {
            return new NextResponse("Unauthorized!", { status: 401 })
        }

        await prismaDb.product.update({
            where: {
                id: params.productId,
            },
            data: {
                name: name,
                price: price,
                categoryId: categoryId,
                sizeId: sizeId,
                colorId: colorId,
                isFeatured: isFeatured,
                isArchived: isArchived,
                images: {
                    deleteMany: {},
                },
            }
        })

        const product = await prismaDb.product.update({
            where: {
                id: params.productId,
            },
            data:{
                images:{
                    create: images.map((image) => ({
                        url: image.url
                    }))
                }
            }
        })

        console.log('Updated product:', JSON.stringify(product, null, 2));

        return NextResponse.json(product)
    } catch (error) {
        console.error('[PRODUCT_PATCH]', error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
export async function DELETE(req, { params }) {
    try {
        const { userId } = auth();

        if (!userId) {
            return new NextResponse("Unauthorized!", { status: 401 })
        }

        if (!params.productId) {
            return new NextResponse("Product is Missing required!", { status: 400 })
        }
        const storeByUserId = await prismaDb.store.findFirst({
            where: {
                id: params.storeId,
                userId: userId,
            }
        })
        if (!storeByUserId) {
            return new NextResponse("Unauthorized!", { status: 401 })
        }

        const product = await prismaDb.product.deleteMany({
            where: {
                // userId: userId,
                id: params.productId,
            }
        })
        return NextResponse.json(product)
    } catch (error) {
        console.error('[PRODUCT_DELETE]', error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}
export async function GET(req, { params }) {
    try {

        if (!params.productId) {
            return new NextResponse("Missing required PRODUCT ID!", { status: 400 })
        }

        const product = await prismaDb.product.findUnique({
            where: {
                id: params.productId,
            },
            include: {
                images: true,
                category: true,
                size: true,
                color: true,
            },
        })
        return NextResponse.json(product)
    } catch (error) {
        console.error('[PRODUCT_GET]', error)
        return new NextResponse("Internal Server Error", { status: 500 })
    }
}

// /**//+
//  * This function handles a PATCH request and performs an operation based on the provided parameters.//+
//  *//+
//  * @param {Request} req - The incoming request object.//+
//  * @param {Object} params - An object containing the parameters extracted from the request.//+
//  * @param {string} params.id - The unique identifier for the resource to be updated.//+
//  * @param {Object} params.data - The data to be updated for the specified resource.//+
//  *//+
//  * @returns {Promise} - A Promise that resolves when the operation is completed successfully,//+
//  *                      or rejects with an error if an issue occurs during the operation.//+
//  *///+
// export async function PATCH(req, {params}){//+
//     try {//+
// //+
//     } catch (error) {//+
//         console.error('[]', error)//+
//     }//+
// }//+
