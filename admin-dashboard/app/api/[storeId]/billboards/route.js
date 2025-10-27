import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prismaDb from '@/lib/pismaDb'

export async function POST(req, {params}) {
    // const params = useParams
    try {
        const { userId } = auth();
        const body = await req.json();
        const { label, imageUrl } = body;
        if (!userId) {
            return new NextResponse("Unauthenticated User!", { status: 401 });
        }
        if (!label) {
            return new NextResponse("Label Name is required", { status: 400 });
        }
        if (!imageUrl) {
            return new NextResponse("Image is required", { status: 400 });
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

        const billboard = await prismaDb.billboard.create({
            data: {
                label,
                imageUrl,
                storeId: params.storeId,
                // userId,
            }
        });
        // return
        return NextResponse.json(billboard);
    } catch (error) {
        console.log('[BILLBOARDS_POST]', error);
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

        const billboards = await prismaDb.billboard.findMany({
            where: {
                storeId: params.storeId,
            }
        });

        return NextResponse.json(billboards);
    } catch (error) {
        console.log('[BILLBOARDS_GET]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}