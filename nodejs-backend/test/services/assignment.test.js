const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("assignment service", async () => {
  let thisService;
  let assignmentCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"assignmentTitle":"new value","courseName":"parentObjectId","trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.955Z","updatedAt":"2026-07-08T09:06:00.955Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"assignmentTitle":"new value","courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.955Z","updatedAt":"2026-07-08T09:06:00.955Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("assignment");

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
    assert.ok(thisService, "Registered the service (assignment)");
  });

  describe("#create", () => {
    const options = {"assignmentTitle":"new value","courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.955Z","updatedAt":"2026-07-08T09:06:00.955Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","dueDate":"2026-07-08T09:06:00.955Z","submissionContent":"new value","submittedAt":"2026-07-08T09:06:00.955Z","score":23};

    beforeEach(async () => {
      assignmentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new assignment", () => {
      assert.strictEqual(assignmentCreated.assignmentTitle, options.assignmentTitle);
assert.strictEqual(assignmentCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(assignmentCreated.description, options.description);
assert.strictEqual(assignmentCreated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(assignmentCreated.submissionContent, options.submissionContent);
assert.strictEqual(assignmentCreated.submittedAt.toISOString(), options.submittedAt);
assert.strictEqual(assignmentCreated.score, options.score);
    });
  });

  describe("#get", () => {
    it("should retrieve a assignment by ID", async () => {
      const retrieved = await thisService.Model.findById(assignmentCreated._id);
      assert.strictEqual(retrieved._id.toString(), assignmentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"assignmentTitle":"updated value","courseName":`${coursesCreated._id}`,"description":"updated value","dueDate":"2026-07-08T09:06:00.955Z","submissionContent":"updated value","submittedAt":"2026-07-08T09:06:00.955Z","score":100};

    it("should update an existing assignment ", async () => {
      const assignmentUpdated = await thisService.Model.findByIdAndUpdate(
        assignmentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(assignmentUpdated.assignmentTitle, options.assignmentTitle);
assert.strictEqual(assignmentUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(assignmentUpdated.description, options.description);
assert.strictEqual(assignmentUpdated.dueDate.toISOString(), options.dueDate);
assert.strictEqual(assignmentUpdated.submissionContent, options.submissionContent);
assert.strictEqual(assignmentUpdated.submittedAt.toISOString(), options.submittedAt);
assert.strictEqual(assignmentUpdated.score, options.score);
    });
  });

  describe("#delete", async () => {
    it("should delete a assignment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const assignmentDeleted = await thisService.Model.findByIdAndDelete(assignmentCreated._id);
      assert.strictEqual(assignmentDeleted._id.toString(), assignmentCreated._id.toString());
    });
  });
});