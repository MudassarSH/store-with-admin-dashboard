import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import prismaDb from '../../../lib/pismaDb'

export async function POST(req) {
    try {
        const { userId } = auth();
        const body = await req.json();
        const { name } = body;
        if (!userId) {
            return new NextResponse("Unauthorized", { status: 401 });
        }
        if (!name) {
            return new NextResponse("Invalid Store Name", { status: 400 });
        }

        const store = await prismaDb.store.create({
            data: {
                name,
                userId,
            }
        });
        // return
        return NextResponse.json(store);
    } catch (error) {
        console.log('[STORE_POST]', error);
        console.log('Request body:', await req.text());
        return new NextResponse("Internal Server Error", { status: 500, error: error })
    }
}