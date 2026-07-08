const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("assignmentSubmission service", async () => {
  let thisService;
  let assignmentSubmissionCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.972Z","updatedAt":"2026-07-08T09:06:00.972Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.973Z","updatedAt":"2026-07-08T09:06:00.973Z","accountStatus":["new value"],"role":"new value","assignmentTitle":"new value","courseName":"parentObjectId","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});
const assignmentCreated = await app.service("assignment").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.973Z","updatedAt":"2026-07-08T09:06:00.973Z","accountStatus":["new value"],"role":"new value","assignmentTitle":"new value","courseName":`${coursesCreated._id}`,"title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","dueDate":"2026-07-08T09:06:00.973Z","submissionContent":"new value","submittedAt":"2026-07-08T09:06:00.973Z","score":23});

  beforeEach(async () => {
    thisService = await app.service("assignmentSubmission");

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
    assert.ok(thisService, "Registered the service (assignmentSubmission)");
  });

  describe("#create", () => {
    const options = {"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.973Z","updatedAt":"2026-07-08T09:06:00.973Z","accountStatus":["new value"],"role":"new value","assignmentTitle":`${assignmentCreated._id}`,"courseName":`${coursesCreated._id}`,"title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","dueDate":"2026-07-08T09:06:00.973Z","submissionContent":"new value","submittedAt":"2026-07-08T09:06:00.973Z","score":23,"submissionDate":"2026-07-08T09:06:00.973Z","fileAssignmentUpload":"new value","gradeGiven":23,"trainerFeedback":"new value","plagiarismScore":23};

    beforeEach(async () => {
      assignmentSubmissionCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new assignmentSubmission", () => {
      assert.strictEqual(assignmentSubmissionCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(assignmentSubmissionCreated.assignmentTitle.toString(), options.assignmentTitle.toString());
assert.strictEqual(assignmentSubmissionCreated.submissionDate.toISOString(), options.submissionDate);
assert.strictEqual(assignmentSubmissionCreated.fileAssignmentUpload, options.fileAssignmentUpload);
assert.strictEqual(assignmentSubmissionCreated.gradeGiven, options.gradeGiven);
assert.strictEqual(assignmentSubmissionCreated.trainerFeedback, options.trainerFeedback);
assert.strictEqual(assignmentSubmissionCreated.plagiarismScore, options.plagiarismScore);
    });
  });

  describe("#get", () => {
    it("should retrieve a assignmentSubmission by ID", async () => {
      const retrieved = await thisService.Model.findById(assignmentSubmissionCreated._id);
      assert.strictEqual(retrieved._id.toString(), assignmentSubmissionCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"assignmentTitle":`${assignmentCreated._id}`,"submissionDate":"2026-07-08T09:06:00.973Z","fileAssignmentUpload":"updated value","gradeGiven":100,"trainerFeedback":"updated value","plagiarismScore":100};

    it("should update an existing assignmentSubmission ", async () => {
      const assignmentSubmissionUpdated = await thisService.Model.findByIdAndUpdate(
        assignmentSubmissionCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(assignmentSubmissionUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(assignmentSubmissionUpdated.assignmentTitle.toString(), options.assignmentTitle.toString());
assert.strictEqual(assignmentSubmissionUpdated.submissionDate.toISOString(), options.submissionDate);
assert.strictEqual(assignmentSubmissionUpdated.fileAssignmentUpload, options.fileAssignmentUpload);
assert.strictEqual(assignmentSubmissionUpdated.gradeGiven, options.gradeGiven);
assert.strictEqual(assignmentSubmissionUpdated.trainerFeedback, options.trainerFeedback);
assert.strictEqual(assignmentSubmissionUpdated.plagiarismScore, options.plagiarismScore);
    });
  });

  describe("#delete", async () => {
    it("should delete a assignmentSubmission", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);
await app.service("assignment").Model.findByIdAndDelete(assignmentCreated._id);;

      const assignmentSubmissionDeleted = await thisService.Model.findByIdAndDelete(assignmentSubmissionCreated._id);
      assert.strictEqual(assignmentSubmissionDeleted._id.toString(), assignmentSubmissionCreated._id.toString());
    });
  });
});