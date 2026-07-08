
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
assignmentTitle: faker.lorem.sentence(1),
description: faker.lorem.sentence(1),
dueDate: faker.lorem.sentence(1),
submissionContent: faker.lorem.sentence(1),
submittedAt: faker.lorem.sentence(1),
score: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
