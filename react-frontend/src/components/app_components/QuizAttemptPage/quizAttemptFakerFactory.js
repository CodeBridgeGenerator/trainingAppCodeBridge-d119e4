
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
startedAt: faker.lorem.sentence(1),
scoreAchieved: faker.lorem.sentence(1),
isPassing: faker.lorem.sentence(1),
timeTakenMins: faker.lorem.sentence(1),
answer: faker.lorem.sentence(1),
submittedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
