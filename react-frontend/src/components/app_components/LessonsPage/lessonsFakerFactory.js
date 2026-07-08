
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(1),
contentType: faker.lorem.sentence(1),
contentUrl: faker.lorem.sentence(1),
durationSeconds: faker.lorem.sentence(1),
orderIndex: faker.lorem.sentence(1),
passingScoreRequired: faker.lorem.sentence(1),
lessonsOrder: faker.lorem.sentence(1),
isDownloadable: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
