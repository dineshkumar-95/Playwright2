import { toFormFields } from "../../utils/formParams"
import {Params as BA_Params, mapJsonParams as BA_mapJsonParams }from "../../models/requests/common/BillingAddress"
export interface Params {
    firstName?: string,
    lastName?: string,
    autoCollection?: 'on' | 'off',
    billingAddress?:BA_Params
}

export function mapJsonParams(params: Params): Record<string, unknown> {
    return {
        ...(params.firstName && { first_name: params.firstName }),
        ...(params.lastName && { last_name: params.lastName }),
        ...(params.autoCollection && { auto_collection: params.autoCollection }),
        ...(params.billingAddress && {billing_address:BA_mapJsonParams(params.billingAddress)})
    }
}

export function mapFormParams(params: Params): Record<string, string> {
    return toFormFields(mapJsonParams(params));
}