import { createTest } from "../src/fixtures/index"
import { urlConstants } from "../src/utils/UiConstants"
import {createCustomer} from "../src/api/services/Customers"
import {Params} from "../src/api/models/requests/CreateCustomerApiRequest"
import {CustomerParams,mapCustomer} from "../src/api/models/responses/CustomerResponse"

const test = createTest(async ({ siteContext, apiContext }) => {
    console.log('*************** FileSetUP - Execution Started ************');
    console.log('*************** FileSetUP - siteContext:appUrl ************:-' + siteContext.appUrl);
    console.log('*************** FileSetUP - Execution Finished ************');

});


test("api test1 - scenario1", async ({ siteContext, apiContext }) => {
console.log('*************** api test1 - scenario1 - Execution Started ************');
const customerparams:Params={
    firstName: 'John',
        lastName: 'Smith',
        autoCollection: 'on',

}
const response = await  createCustomer(apiContext, customerparams);
const responseJson = await response.json();
const customer:CustomerParams =  mapCustomer(responseJson);
console.log(responseJson);
console.log(customerparams.firstName);
console.log('*************** api test1 - scenario1 - Execution Finished ************');
})