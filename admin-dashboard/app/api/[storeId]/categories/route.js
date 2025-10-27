import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prismaDb from '@/lib/pismaDb'

export async function POST(req, {params}) {
    // const params = useParams
    try {
        const { userId } = auth();
        const body = await req.json();
        const { name, billboardId } = body;
        if (!userId) {
            return new NextResponse("Unauthenticated User!", { status: 401 });
        }
        if (!name) {
            return new NextResponse("Category Name is required", { status: 400 });
        }
        if (!billboardId) {
            return new NextResponse("Please Select Billboard", { status: 400 });
        }
        if(!params.storeId){
            return new NextResponse("Missing required storeId!", {status: 400})
        }
        const storeByUserId = await prismaDb.store.findFirst({
            where:{
                id: params.storeId,
                userId: userId,
            }
        })
        if(!storeByUserId){
            return new NextResponse("Unauthorized!",{status: 401})
        }

        const category = await prismaDb.category.create({
            data: {
                name,
                billboardId,
                storeId: params.storeId,
                // userId,
            }
        });
        // return
        return NextResponse.json(category);
    } catch (error) {
        console.log('[CATEGORIES_POST]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}


export async function GET(req, {params}) {
    // const params = useParams
        try {
            // const { userId } = auth();

            // if (!userId) {
            //     return new NextResponse("Unauthenticated User!", { status: 401 });
            // }

            if (!params.storeId) {
                return new NextResponse("Missing required storeId!", { status: 400 });
            }

        if(!params.storeId){
            return new NextResponse("Missing required storeId!", {status: 400})
        }

        const category = await prismaDb.category.findMany({
            where: {
                storeId: params.storeId,
            }
        });

        return NextResponse.json(category);
    } catch (error) {
        console.log('[CATEGORIES_GET]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}