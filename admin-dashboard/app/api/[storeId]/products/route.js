import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prismaDb from '@/lib/pismaDb'

export async function POST(req, { params }) {
    // const params = useParams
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
        } = body;
        if (!userId) {
            return new NextResponse("Unauthenticated User!", { status: 401 });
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

        if (!params.storeId) {
            return new NextResponse("Missing required storeId!", { status: 400 })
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

        const product = await prismaDb.product.create({
            data: {
                name,
                price,
                categoryId,
                sizeId,
                colorId,
                isFeatured,
                isArchived,
                storeId: params.storeId,
                images: {
                    createMany: {
                        data: images.map((image) => ({
                            url: image.url
                        }))
                        // data:{
                        //     ...images.map((images)=> images)
                        // }
                    }
                }
                // userId,
            }
        });
        // return
        return NextResponse.json(product);
    } catch (error) {
        console.log('[PRODUCTS_POST]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}


export async function GET(req, { params }) {
    // const params = useParams
    try {
        const { searchParams } = new URL(req.url)
        const categoryId = searchParams.get('categoryId') || undefined;
        const sizeId = searchParams.get('sizeId') || undefined;
        const colorId = searchParams.get('colorId') || undefined;
        const isFeatured = searchParams.get('isFeatured') || undefined;

        if (!params.storeId) {
            return new NextResponse("Missing required storeId!", { status: 400 });
        }

        console.log('Fetching products with params:', {
            storeId: params.storeId,
            categoryId,
            sizeId,
            colorId,
            isFeatured
        });
        await new Promise(resolve => setTimeout(resolve, 1000)); // 1 second delay
        const product = await prismaDb.product.findMany({
            where: {
                storeId: params.storeId,
                categoryId,
                sizeId,
                colorId,
                isFeatured: isFeatured ? true : undefined,
                isArchived: false,
            },
            include: {
                images: true,
                category: true,
                size: true,
                color: true,
            },
            orderBy: {
                createdAt: "desc"
            }
        });

        console.log(`Found ${product.length} products`);
        console.log('First product:', JSON.stringify(product[0], null, 2));

        return NextResponse.json(product);
    } catch (error) {
        console.log('[PRODUCTS_GET]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}