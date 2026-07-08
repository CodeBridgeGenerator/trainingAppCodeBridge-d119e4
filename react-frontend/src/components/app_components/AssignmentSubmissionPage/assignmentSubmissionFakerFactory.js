
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
submissionDate: faker.lorem.sentence(1),
fileAssignmentUpload: faker.lorem.sentence(1),
gradeGiven: faker.lorem.sentence(1),
trainerFeedback: faker.lorem.sentence(1),
plagiarismScore: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
