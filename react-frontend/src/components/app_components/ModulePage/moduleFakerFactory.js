
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
courseName: faker.lorem.sentence(1),
title: faker.lorem.sentence(1),
orderIndex: faker.lorem.sentence(1),
status: "NotAvailable",
createdAt: faker.lorem.sentence(1),
updatedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
