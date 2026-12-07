
export interface Params{
    firstName?: string;
    lastName?: string;
    email?: string;
    line1?: string;
    state?: string;
    zip?: string;
    country?: string

}

export function mapJsonParams(params:Params):Record<string,unknown>{

    return{
    ...(params.firstName && { first_name: params.firstName }),
        ...(params.lastName && { last_name: params.lastName }),
        ...(params.email && { email: params.email }),
        ...(params.line1 && { line1: params.line1 }),
        ...(params.state && { state: params.state }),
        ...(params.zip && { zip: params.zip }),
        ...(params.country && { country: params.country }),
    }

}