import { APIRequestContext, APIResponse, Response } from "@playwright/test"
import { Params, mapFormParams } from "../models/requests/CreateCustomerApiRequest"



export async function createCustomer(apiContext: APIRequestContext, params: Params): Promise<APIResponse> {
    return apiContext.post(
        'customers',
        { form: mapFormParams(params) }
    );
}

export async function updateCustomer(apiContext: APIRequestContext, params: Params, customerId: string):Promise<APIResponse> {
    return apiContext.post(
        'customers/${customerId}',
        {form:mapFormParams(params)}
    )
    
}

export async function getCustomer(apiContext: APIRequestContext, customerId: string):Promise<APIResponse> {
    
    return apiContext.get(
        'customers/${customerId}'
    )
}