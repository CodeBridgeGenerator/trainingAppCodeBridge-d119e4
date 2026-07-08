
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
gateaway: faker.date.past(""),
gateawayTransactionNumber: faker.date.past(""),
amount: faker.date.past(""),
status: faker.date.past(""),
paymentDate: faker.date.past(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
