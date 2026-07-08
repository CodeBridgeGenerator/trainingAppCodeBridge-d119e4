const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("courses service", async () => {
  let thisService;
  let courseCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.881Z","updatedAt":"2026-07-08T09:06:00.881Z","accountStatus":["new value"],"role":"new value"});

  beforeEach(async () => {
    thisService = await app.service("courses");

    // Create users here
    usersServiceResults = await app.service("users").Model.create(usersRefData);
    users = {
      createdBy: usersServiceResults[0]._id,
      updatedBy: usersServiceResults[0]._id,
    };
  });

  after(async () => {
    if (usersServiceResults) {
      await Promise.all(
        usersServiceResults.map((i) =>
          app.service("users").Model.findByIdAndDelete(i._id)
        )
      );
    }
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (courses)");
  });

  describe("#create", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.881Z","updatedAt":"2026-07-08T09:06:00.881Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"};

    beforeEach(async () => {
      courseCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new course", () => {
      assert.strictEqual(courseCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(courseCreated.title, options.title);
assert.strictEqual(courseCreated.description, options.description);
assert.strictEqual(courseCreated.category, options.category);
assert.strictEqual(courseCreated.level, options.level);
assert.strictEqual(courseCreated.thumnailUrl, options.thumnailUrl);
assert.strictEqual(courseCreated.status, options.status);
assert.strictEqual(courseCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(courseCreated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(courseCreated.timeSlot, options.timeSlot);
    });
  });

  describe("#get", () => {
    it("should retrieve a course by ID", async () => {
      const retrieved = await thisService.Model.findById(courseCreated._id);
      assert.strictEqual(retrieved._id.toString(), courseCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"title":"updated value","description":"updated value","category":"updated value","level":"updated value","thumnailUrl":"updated value","status":["updated value"],"createdAt":"2026-07-08T09:06:00.881Z","updatedAt":"2026-07-08T09:06:00.881Z","timeSlot":"updated value"};

    it("should update an existing course ", async () => {
      const courseUpdated = await thisService.Model.findByIdAndUpdate(
        courseCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(courseUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(courseUpdated.title, options.title);
assert.strictEqual(courseUpdated.description, options.description);
assert.strictEqual(courseUpdated.category, options.category);
assert.strictEqual(courseUpdated.level, options.level);
assert.strictEqual(courseUpdated.thumnailUrl, options.thumnailUrl);
assert.strictEqual(courseUpdated.status, options.status);
assert.strictEqual(courseUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(courseUpdated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(courseUpdated.timeSlot, options.timeSlot);
    });
  });

  describe("#delete", async () => {
    it("should delete a course", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);;

      const courseDeleted = await thisService.Model.findByIdAndDelete(courseCreated._id);
      assert.strictEqual(courseDeleted._id.toString(), courseCreated._id.toString());
    });
  });
});