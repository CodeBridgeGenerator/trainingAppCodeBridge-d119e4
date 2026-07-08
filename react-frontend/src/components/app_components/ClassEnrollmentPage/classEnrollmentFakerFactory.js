
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
enrollmentDate: faker.lorem.sentence(1),
progress: faker.lorem.sentence(1),
courseStatus: faker.lorem.sentence(1),
finalGrade: faker.lorem.sentence(1),
completedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
