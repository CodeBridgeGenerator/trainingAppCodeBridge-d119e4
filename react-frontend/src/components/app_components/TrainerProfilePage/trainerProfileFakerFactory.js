
import { faker } from "@faker-js/faker";
export default (user,count) => {
    let data = [];
    for (let i = 0; i < count; i++) {
        const fake = {
fullName: faker.lorem.sentence(""),
bio: faker.lorem.sentence(""),
specialization: faker.lorem.sentence(""),
certifications: faker.lorem.sentence(""),
country: faker.lorem.sentence(""),
languagesSpoken: faker.lorem.sentence(""),

updatedBy: user._id,
createdBy: user._id
        };
        data = [...data, fake];
    }
    return data;
};
