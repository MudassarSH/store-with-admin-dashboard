import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prismaDb from '@/lib/pismaDb'

export async function POST(req, {params}) {
    // const params = useParams
    try {
        const { userId } = auth();
        const body = await req.json();
        const { name, value } = body;
        if (!userId) {
            return new NextResponse("Unauthenticated User!", { status: 401 });
        }
        if (!name) {
            return new NextResponse("Name is required", { status: 400 });
        }
        if (!value) {
            return new NextResponse("Size value is required", { status: 400 });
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

        const size = await prismaDb.size.create({
            data: {
                name,
                value,
                storeId: params.storeId,
                // userId,
            }
        });
        // return
        return NextResponse.json(size);
    } catch (error) {
        console.log('[SIZES_POST]', error);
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

        const size = await prismaDb.size.findMany({
            where: {
                storeId: params.storeId,
            }
        });

        return NextResponse.json(size);
    } catch (error) {
        console.log('[SIZES_GET]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}