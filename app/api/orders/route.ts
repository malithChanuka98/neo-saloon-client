import { createOrder } from "@/controllers/order/createOrder";
import OrderCreationRequestSchema from "@/types/dto/orderCreation";
import { getUser } from "@/utils/authentication";
import { getFirstError } from "@/utils/getFirstZodError";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request : NextRequest){

    const user = await getUser(request)

    console.log(user)

    const body = await request.json()

    const validationResult = OrderCreationRequestSchema.safeParse(body)

    if(!validationResult.success){
        const message = getFirstError(validationResult.error)

        return NextResponse.json(
            {
                message : message
            },
            {
                status : 400
            }
        )
    }

    try{
        const response = await createOrder(
            validationResult.data,
            user?.id
        )

        return NextResponse.json(
            {
                message : "Order created successfully",
                order : response
            },
            {
                status : 201
            }
        )

    }catch(error){
        if(error instanceof Error){
            return NextResponse.json(
                {
                    message : error.message
                },
                {
                    status : 400
                }
            )
        }
        return NextResponse.json(
            {
                message : "Internal server error"
            },
            {
                status : 500
            }
        )
    }
}