
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
name: faker.datatype.number(""),
domain: faker.datatype.number(""),
address: faker.lorem.sentence(1),
city: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),
industry: faker.lorem.sentence(1),
createdAt: faker.date.past(""),
updatedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
