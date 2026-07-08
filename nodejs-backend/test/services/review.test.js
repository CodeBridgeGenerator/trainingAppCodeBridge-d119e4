const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("review service", async () => {
  let thisService;
  let reviewCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"courseName":"parentObjectId","trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.068Z","updatedAt":"2026-07-08T09:06:01.068Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.068Z","updatedAt":"2026-07-08T09:06:01.068Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("review");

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
    assert.ok(thisService, "Registered the service (review)");
  });

  describe("#create", () => {
    const options = {"courseName":`${coursesCreated._id}`,"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.068Z","updatedAt":"2026-07-08T09:06:01.068Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","rating":23,"comment":"new value"};

    beforeEach(async () => {
      reviewCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new review", () => {
      assert.strictEqual(reviewCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(reviewCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(reviewCreated.rating, options.rating);
assert.strictEqual(reviewCreated.comment, options.comment);
assert.strictEqual(reviewCreated.createdAt.toISOString(), options.createdAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a review by ID", async () => {
      const retrieved = await thisService.Model.findById(reviewCreated._id);
      assert.strictEqual(retrieved._id.toString(), reviewCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"rating":100,"comment":"updated value","createdAt":"2026-07-08T09:06:01.068Z"};

    it("should update an existing review ", async () => {
      const reviewUpdated = await thisService.Model.findByIdAndUpdate(
        reviewCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(reviewUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(reviewUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(reviewUpdated.rating, options.rating);
assert.strictEqual(reviewUpdated.comment, options.comment);
assert.strictEqual(reviewUpdated.createdAt.toISOString(), options.createdAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a review", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const reviewDeleted = await thisService.Model.findByIdAndDelete(reviewCreated._id);
      assert.strictEqual(reviewDeleted._id.toString(), reviewCreated._id.toString());
    });
  });
});