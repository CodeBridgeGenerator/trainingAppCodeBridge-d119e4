const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("discussionThreads service", async () => {
  let thisService;
  let discussionThreadCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"courseName":"parentObjectId","trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.039Z","updatedAt":"2026-07-08T09:06:01.039Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.039Z","updatedAt":"2026-07-08T09:06:01.039Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("discussionThreads");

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
    assert.ok(thisService, "Registered the service (discussionThreads)");
  });

  describe("#create", () => {
    const options = {"courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.039Z","updatedAt":"2026-07-08T09:06:01.039Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","authorName":"new value","content":"new value"};

    beforeEach(async () => {
      discussionThreadCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new discussionThread", () => {
      assert.strictEqual(discussionThreadCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(discussionThreadCreated.authorName, options.authorName);
assert.strictEqual(discussionThreadCreated.title, options.title);
assert.strictEqual(discussionThreadCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(discussionThreadCreated.content, options.content);
    });
  });

  describe("#get", () => {
    it("should retrieve a discussionThread by ID", async () => {
      const retrieved = await thisService.Model.findById(discussionThreadCreated._id);
      assert.strictEqual(retrieved._id.toString(), discussionThreadCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"courseName":`${coursesCreated._id}`,"authorName":"updated value","title":"updated value","createdAt":"2026-07-08T09:06:01.039Z","content":"updated value"};

    it("should update an existing discussionThread ", async () => {
      const discussionThreadUpdated = await thisService.Model.findByIdAndUpdate(
        discussionThreadCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(discussionThreadUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(discussionThreadUpdated.authorName, options.authorName);
assert.strictEqual(discussionThreadUpdated.title, options.title);
assert.strictEqual(discussionThreadUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(discussionThreadUpdated.content, options.content);
    });
  });

  describe("#delete", async () => {
    it("should delete a discussionThread", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const discussionThreadDeleted = await thisService.Model.findByIdAndDelete(discussionThreadCreated._id);
      assert.strictEqual(discussionThreadDeleted._id.toString(), discussionThreadCreated._id.toString());
    });
  });
});