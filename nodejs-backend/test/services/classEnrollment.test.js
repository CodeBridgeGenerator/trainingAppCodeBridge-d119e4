const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("classEnrollment service", async () => {
  let thisService;
  let classEnrollmentCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.989Z","updatedAt":"2026-07-08T09:06:00.989Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.989Z","updatedAt":"2026-07-08T09:06:00.989Z","accountStatus":["new value"],"role":"new value","courseName":"parentObjectId","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("classEnrollment");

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
    assert.ok(thisService, "Registered the service (classEnrollment)");
  });

  describe("#create", () => {
    const options = {"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.989Z","updatedAt":"2026-07-08T09:06:00.989Z","accountStatus":["new value"],"role":"new value","courseName":`${coursesCreated._id}`,"title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value","enrollmentDate":"2026-07-08T09:06:00.989Z","progress":23,"courseStatus":"new value","finalGrade":23,"completedAt":"2026-07-08T09:06:00.989Z"};

    beforeEach(async () => {
      classEnrollmentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new classEnrollment", () => {
      assert.strictEqual(classEnrollmentCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(classEnrollmentCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(classEnrollmentCreated.enrollmentDate.toISOString(), options.enrollmentDate);
assert.strictEqual(classEnrollmentCreated.progress, options.progress);
assert.strictEqual(classEnrollmentCreated.courseStatus, options.courseStatus);
assert.strictEqual(classEnrollmentCreated.finalGrade, options.finalGrade);
assert.strictEqual(classEnrollmentCreated.completedAt.toISOString(), options.completedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a classEnrollment by ID", async () => {
      const retrieved = await thisService.Model.findById(classEnrollmentCreated._id);
      assert.strictEqual(retrieved._id.toString(), classEnrollmentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"courseName":`${coursesCreated._id}`,"enrollmentDate":"2026-07-08T09:06:00.989Z","progress":100,"courseStatus":"updated value","finalGrade":100,"completedAt":"2026-07-08T09:06:00.989Z"};

    it("should update an existing classEnrollment ", async () => {
      const classEnrollmentUpdated = await thisService.Model.findByIdAndUpdate(
        classEnrollmentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(classEnrollmentUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(classEnrollmentUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(classEnrollmentUpdated.enrollmentDate.toISOString(), options.enrollmentDate);
assert.strictEqual(classEnrollmentUpdated.progress, options.progress);
assert.strictEqual(classEnrollmentUpdated.courseStatus, options.courseStatus);
assert.strictEqual(classEnrollmentUpdated.finalGrade, options.finalGrade);
assert.strictEqual(classEnrollmentUpdated.completedAt.toISOString(), options.completedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a classEnrollment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const classEnrollmentDeleted = await thisService.Model.findByIdAndDelete(classEnrollmentCreated._id);
      assert.strictEqual(classEnrollmentDeleted._id.toString(), classEnrollmentCreated._id.toString());
    });
  });
});