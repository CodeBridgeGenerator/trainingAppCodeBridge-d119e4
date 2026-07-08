
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(""),
email: faker.lorem.sentence(""),
role: faker.lorem.sentence(""),
passwordHash: faker.lorem.sentence(""),
createdAt: faker.lorem.sentence(""),
updatedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
