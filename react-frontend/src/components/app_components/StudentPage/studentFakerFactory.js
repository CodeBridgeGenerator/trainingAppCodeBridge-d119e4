
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(1),
email: faker.internet.email(),
phoneNumber: faker.lorem.sentence(1),
dateOfBirth: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),
githubUsername: faker.lorem.sentence(1),
passwordHash: faker.lorem.sentence(1),
createdAt: faker.lorem.sentence(1),
updatedAt: faker.lorem.sentence(1),
emailVerified: faker.lorem.sentence(1),
accountStatus: "NotActive",

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
