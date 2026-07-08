const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("comment service", async () => {
  let thisService;
  let commentCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"threadsName":"new value","authorName":"parentObjectId","courseName":"parentObjectId","trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.056Z","updatedAt":"2026-07-08T09:06:01.056Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"threadsName":"new value","authorName":"parentObjectId","courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.056Z","updatedAt":"2026-07-08T09:06:01.056Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});
const discussionThreadsCreated = await app.service("discussionThreads").Model.create({"threadsName":"new value","authorName":"new value","courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.056Z","updatedAt":"2026-07-08T09:06:01.056Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","content":"new value"});

  beforeEach(async () => {
    thisService = await app.service("comment");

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
    assert.ok(thisService, "Registered the service (comment)");
  });

  describe("#create", () => {
    const options = {"threadsName":"new value","authorName":`${discussionThreadsCreated._id}`,"courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.056Z","updatedAt":"2026-07-08T09:06:01.056Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","content":"new value","comment":"new value"};

    beforeEach(async () => {
      commentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new comment", () => {
      assert.strictEqual(commentCreated.threadsName, options.threadsName);
assert.strictEqual(commentCreated.authorName.toString(), options.authorName.toString());
assert.strictEqual(commentCreated.comment, options.comment);
assert.strictEqual(commentCreated.createdAt.toISOString(), options.createdAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a comment by ID", async () => {
      const retrieved = await thisService.Model.findById(commentCreated._id);
      assert.strictEqual(retrieved._id.toString(), commentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"threadsName":"updated value","authorName":`${discussionThreadsCreated._id}`,"comment":"updated value","createdAt":"2026-07-08T09:06:01.056Z"};

    it("should update an existing comment ", async () => {
      const commentUpdated = await thisService.Model.findByIdAndUpdate(
        commentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(commentUpdated.threadsName, options.threadsName);
assert.strictEqual(commentUpdated.authorName.toString(), options.authorName.toString());
assert.strictEqual(commentUpdated.comment, options.comment);
assert.strictEqual(commentUpdated.createdAt.toISOString(), options.createdAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a comment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);
await app.service("discussionThreads").Model.findByIdAndDelete(discussionThreadsCreated._id);;

      const commentDeleted = await thisService.Model.findByIdAndDelete(commentCreated._id);
      assert.strictEqual(commentDeleted._id.toString(), commentCreated._id.toString());
    });
  });
});