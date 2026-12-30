import { createService } from "@/controllers/services/creatService"
import deleteService from "@/controllers/services/deleteService"
import { editService } from "@/controllers/services/editService"
import { retrieveServices } from "@/controllers/services/retrieveServices"
import ServiceCreationRequestSchema from "@/types/dto/serviceCreationRequest"
import ServiceUpdateRequestSchema from "@/types/dto/serviceUpdateRequest"
import { getUser, isPrivileged } from "@/utils/authentication"
import { getFirstError } from "@/utils/getFirstZodError"
import getPaginationInfo from "@/utils/pageInfoRetrieval"
import { request } from "https"
import { NextRequest, NextResponse } from "next/server"

export async function GET(request : NextRequest) {

    const params = getPaginationInfo(request)

    const hasPrivilege = await isPrivileged(request , "service:read")

    try{

        const data = await retrieveServices(params , hasPrivilege)

        return NextResponse.json(
            {
                message : "Services fetched successfully",
                services : data.services,
                pagination : data.pagination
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
    }

    

}

export async function POST(request : NextRequest){

    if(!await isPrivileged(request , "service:create")){
        return NextResponse.json(
            {
                message : "Forbidden"
            },
            {
                status : 403
            }
        )
    }


    const body = await request.json()

    const validationResult = ServiceCreationRequestSchema.safeParse(body)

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
        
        await createService(validationResult.data)

        return NextResponse.json(
            {
                message : "Service created successfully"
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

export async function PUT(request : NextRequest) {

    try{

        if(!await isPrivileged(request , "service:update")){
            return NextResponse.json(
                {
                    message : "Forbidden"
                },
                {
                    status : 403
                }
            )
        }

        const serviceId = request.nextUrl.searchParams.get("serviceId")||""

        const body = await request.json()


        const validationResult = ServiceUpdateRequestSchema.safeParse(body)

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

        await editService(validationResult.data , serviceId)

        return NextResponse.json(
            {
                message : "Service updated successfully"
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

    }

}

export async function DELETE(request : NextRequest) {

    try{

        if(!await isPrivileged(request , "service:delete")){
            return NextResponse.json(
                {
                    message : "Forbidden"
                },
                {
                    status : 403
                }
            )
        }

        const serviceId = request.nextUrl.searchParams.get("serviceId")||""

        await deleteService(serviceId)

        return NextResponse.json(
            {
                message : "Service deleted successfully"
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
    }  
}