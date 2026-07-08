
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.datatype.boolean(""),
email: faker.datatype.boolean(""),
phoneNumber: faker.lorem.sentence(1),
profilePicture: faker.lorem.sentence(1),
country: faker.lorem.sentence(1),
passwordHash: faker.lorem.sentence(1),
createdAt: faker.datatype.boolean(""),
updatedAt: faker.lorem.sentence(1),
accountStatus: "Active",
role: faker.lorem.sentence(1),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
