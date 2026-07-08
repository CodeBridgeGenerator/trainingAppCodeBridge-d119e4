
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
title: faker.lorem.sentence(1),
questionText: faker.lorem.sentence(1),
correctAnswerOption: faker.lorem.sentence(1),
passingScoreRequired: faker.lorem.sentence(1),
timeLimitMinutes: faker.lorem.sentence(1),
adaptiveDifficulty: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
