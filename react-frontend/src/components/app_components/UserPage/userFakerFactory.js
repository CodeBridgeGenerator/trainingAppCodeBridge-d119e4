
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(1),
email: faker.internet.email(),
role: faker.lorem.sentence(1),
isActive: faker.lorem.sentence(1),
accessToken: faker.lorem.sentence(1),
refreshToken: faker.lorem.sentence(1),
tokenExpiredAt: faker.lorem.sentence(1),
createdAt: faker.lorem.sentence(1),
lastSyncedAt: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
