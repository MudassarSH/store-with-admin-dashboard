// import { NextResponse } from "next/server";
// import prismaDb from "@/lib/pismaDb";

// const corsHeaders = {
//     "Access-Control-Allow-Origin": "*",
//     "Access-Control-Allow-Methods": "POST, GET, PUT, DELETE, OPTIONS",
//     "Access-Control-Allow-Headers": "Content-Type, Authorization",
// };

// export async function OPTIONS() {
//     return NextResponse.json({}, { headers: corsHeaders });
// }

// export async function POST(req, { params }) {
//     try {
//         const { productIds } = await req.json();
        
//         if (!productIds || productIds.length === 0) {
//             return new NextResponse("Invalid productIds", { status: 400 });
//         }

//         const products = await prismaDb.product.findMany({
//             where: {
//                 id: {
//                     in: productIds
//                 }
//             }
//         });

//         // Calculate total amount
//         const totalAmount = products.reduce((total, product) => total + product.price, 0);

//         // Create order
//         const order = await prismaDb.order.create({
//             data: {
//                 storeId: params.storeId,
//                 isPaid: false,
//                 orderItems: {
//                     create: productIds.map((productId) => ({
//                         product: {
//                             connect: {
//                                 id: productId
//                             }
//                         }
//                     }))
//                 },
//                 totalAmount: totalAmount
//             }
//         });

//         // Return order details
//         return NextResponse.json({
//             orderId: order.id,
//             totalAmount: totalAmount,
//             // You can redirect to a custom payment page or order confirmation
//             redirectUrl: `${process.env.FRONTEND_STORE_URL}/order/${order.id}`,
//         }, { headers: corsHeaders });
//     } catch (error) {
//         console.error('[CHECKOUT_ERROR]', error);
//         return new NextResponse("Internal error", { status: 500 });
//     }
// }

import { NextResponse } from "next/server";
import prismaDb from "@/lib/pismaDb";

export async function POST(req) {
    try {
        const { orderId, status, paymentMethod } = await req.json();

        if (!orderId) {
            return new NextResponse("Order ID is required", { status: 400 });
        }

        // Update order status
        const updatedOrder = await prismaDb.order.update({
            where: {
                id: orderId
            },
            data: {
                isPaid: status === 'paid',
                paymentMethod: paymentMethod || 'COD',
                updatedAt: new Date()
            }
        });

        return NextResponse.json(updatedOrder);
    } catch (error) {
        console.error('Order update error:', error);
        return new NextResponse(`Error: ${error.message}`, { status: 400 });
    }
}

export async function OPTIONS() {
    return new NextResponse('OK', {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
    });
}
