const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("student service", async () => {
  let thisService;
  let studentCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("student");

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
    assert.ok(thisService, "Registered the service (student)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:00.863Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.863Z","updatedAt":"2026-07-08T09:06:00.863Z","emailVerified":"new value","accountStatus":["new value"]};

    beforeEach(async () => {
      studentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new student", () => {
      assert.strictEqual(studentCreated.fullName, options.fullName);
assert.strictEqual(studentCreated.email, options.email);
assert.strictEqual(studentCreated.phoneNumber, options.phoneNumber);
assert.strictEqual(studentCreated.dateOfBirth.toISOString(), options.dateOfBirth);
assert.strictEqual(studentCreated.country, options.country);
assert.strictEqual(studentCreated.githubUsername, options.githubUsername);
assert.strictEqual(studentCreated.passwordHash, options.passwordHash);
assert.strictEqual(studentCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(studentCreated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(studentCreated.emailVerified, options.emailVerified);
assert.strictEqual(studentCreated.accountStatus, options.accountStatus);
    });
  });

  describe("#get", () => {
    it("should retrieve a student by ID", async () => {
      const retrieved = await thisService.Model.findById(studentCreated._id);
      assert.strictEqual(retrieved._id.toString(), studentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","email":"updated value","phoneNumber":100,"dateOfBirth":"2026-07-08T09:06:00.863Z","country":"updated value","githubUsername":"updated value","passwordHash":"updated value","createdAt":"2026-07-08T09:06:00.863Z","updatedAt":"2026-07-08T09:06:00.863Z","emailVerified":"updated value","accountStatus":["updated value"]};

    it("should update an existing student ", async () => {
      const studentUpdated = await thisService.Model.findByIdAndUpdate(
        studentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(studentUpdated.fullName, options.fullName);
assert.strictEqual(studentUpdated.email, options.email);
assert.strictEqual(studentUpdated.phoneNumber, options.phoneNumber);
assert.strictEqual(studentUpdated.dateOfBirth.toISOString(), options.dateOfBirth);
assert.strictEqual(studentUpdated.country, options.country);
assert.strictEqual(studentUpdated.githubUsername, options.githubUsername);
assert.strictEqual(studentUpdated.passwordHash, options.passwordHash);
assert.strictEqual(studentUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(studentUpdated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(studentUpdated.emailVerified, options.emailVerified);
assert.strictEqual(studentUpdated.accountStatus, options.accountStatus);
    });
  });

  describe("#delete", async () => {
    it("should delete a student", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const studentDeleted = await thisService.Model.findByIdAndDelete(studentCreated._id);
      assert.strictEqual(studentDeleted._id.toString(), studentCreated._id.toString());
    });
  });
});