
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),
category: faker.lorem.sentence(1),
level: faker.lorem.sentence(1),
thumnailUrl: faker.lorem.sentence(1),
status: "NotAvailable",
createdAt: faker.lorem.sentence(1),
updatedAt: faker.lorem.sentence(1),
timeSlot: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
