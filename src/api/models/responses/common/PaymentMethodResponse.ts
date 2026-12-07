export interface Params{
    object?: string;
  type?: string;
  referenceId?: string;
  gateway?: string;
  gatewayAccountId?: string;
  status?: string;
}

export function mapPaymentMethod(params?:Record<string,unknown>):Params|undefined{
    if(!params){
        return undefined;
    }

    return {
    object: params.object as string,
    type: params.type as string,
    referenceId: params.reference_id as string,
    gateway: params.gateway as string,
    gatewayAccountId: params.gateway_account_id as string,
    status: params.status as string,


    }

}