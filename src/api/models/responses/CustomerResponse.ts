
import { Params, mapPaymentMethod } from "../responses/common/PaymentMethodResponse"


export interface CustomerParams {
    customer: {
        id?: string
        firstName?: string;
        lastName?: string;
        email?: string;
        paymentMethod?: Params
    }
}

export function mapCustomer(inputJson: Record<string, unknown>): CustomerParams {
    const customer = inputJson.customer as Record<string, unknown>;
    const paymentMethod = customer.payment_method as Record<string, unknown>;
    return {
        customer: {
            id: customer.id as string,
            firstName: customer.first_name as string,
            lastName: customer.last_name as string,
            email: customer.email as string,
            paymentMethod: mapPaymentMethod(paymentMethod),
        }
    }

}