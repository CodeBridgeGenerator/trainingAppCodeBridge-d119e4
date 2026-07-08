
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
amount: faker.lorem.sentence(1),
currency: faker.lorem.sentence(""),
status: faker.lorem.sentence(""),
createdAt: faker.lorem.sentence(1),
paidAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
