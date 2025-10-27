import prismaDb from "@/lib/pismaDb";
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation";
import { NextResponse } from "next/server"

export async function PATCH(req, {params}){
    try {
        const {userId} = auth();
        const body = await req.json();
        const {label, imageUrl} = body
        if (!userId){
            return new NextResponse("Unauthenticated!",{status: 401})
        }
        if(!label){
            return new NextResponse("Missing required name field!", {status: 400})
        }
        if(!imageUrl){
            return new NextResponse("Missing required Image URL!", {status: 400})
        }
        if(!params.billboardId){
            return new NextResponse("Missing required Billboard field!", {status: 400})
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

        const billboard = await prismaDb.billboard.updateMany({
            where:{
                id: params.billboardId,
            },
            data:{
                label: label,
                imageUrl: imageUrl,
            }
        })
        return NextResponse.json(billboard)
    } catch (error) {
        console.error('[BILLBOARD_PATCH]', error)
        return new NextResponse("Internal Server Error", {status: 500})
    }
}
export async function DELETE(req, {params}){
    try {
        const {userId} = auth();

        if (!userId){
            return new NextResponse("Unauthorized!",{status: 401})
        }

        if(!params.billboardId){
            return new NextResponse("Missing required Billboard ID!", {status: 400})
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

        const billboard = await prismaDb.billboard.deleteMany({
            where:{
                // userId: userId,
                id: params.billboardId,
            }
        })
        return NextResponse.json(billboard)
    } catch (error) {
        console.error('[BILLBOARD_DELETE]', error)
        return new NextResponse("Internal Server Error", {status: 500})
    }
}
export async function GET(req, {params}){
    try {

        if(!params.billboardId){
            return new NextResponse("Missing required Billboard ID!", {status: 400})
        }

        const billboard = await prismaDb.billboard.findUnique({
            where:{
                id: params.billboardId,
            }
        })
        return NextResponse.json(billboard)
    } catch (error) {
        console.error('[BILLBOARD_GET]', error)
        return new NextResponse("Internal Server Error", {status: 500})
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
