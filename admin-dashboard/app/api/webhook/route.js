import { NextResponse } from "next/server";
// import prismaDb from "@/lib/prismaDb";
import prismaDb from "@/lib/pismaDb";

export default async function POST(req) {
  try {
    const { orderId, status, address, phone } = await req.json();

    if (!orderId) {
      return new NextResponse("Order ID is required", { status: 400 });
    }

    // Update order status
    const updatedOrder = await prismaDb.order.update({
      where: {
        id: orderId,
      },
      data: {
        isPaid: status === 'paid',
        address: address || '',
        phone: phone || '',
      },
      include: {
        orderItems: true,
      },
    });

    // Archive products if the order is paid
    if (status === 'paid') {
      const productIds = updatedOrder.orderItems.map(
        (orderItem) => orderItem.productId
      );

      await prismaDb.product.updateMany({
        where: {
          id: {
            in: productIds,
          },
        },
        data: {
          isArchived: true,
        },
      });
    }

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    console.error('Webhook error:', error);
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
