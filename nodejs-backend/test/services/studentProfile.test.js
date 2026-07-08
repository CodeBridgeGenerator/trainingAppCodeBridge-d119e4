const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("studentProfile service", async () => {
  let thisService;
  let studentProfileCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("studentProfile");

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
    assert.ok(thisService, "Registered the service (studentProfile)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","bio":"new value","enrollment":"new value","goals":"new value"};

    beforeEach(async () => {
      studentProfileCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new studentProfile", () => {
      assert.strictEqual(studentProfileCreated.fullName, options.fullName);
assert.strictEqual(studentProfileCreated.bio, options.bio);
assert.strictEqual(studentProfileCreated.enrollment, options.enrollment);
assert.strictEqual(studentProfileCreated.goals, options.goals);
    });
  });

  describe("#get", () => {
    it("should retrieve a studentProfile by ID", async () => {
      const retrieved = await thisService.Model.findById(studentProfileCreated._id);
      assert.strictEqual(retrieved._id.toString(), studentProfileCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","bio":"updated value","enrollment":"updated value","goals":"updated value"};

    it("should update an existing studentProfile ", async () => {
      const studentProfileUpdated = await thisService.Model.findByIdAndUpdate(
        studentProfileCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(studentProfileUpdated.fullName, options.fullName);
assert.strictEqual(studentProfileUpdated.bio, options.bio);
assert.strictEqual(studentProfileUpdated.enrollment, options.enrollment);
assert.strictEqual(studentProfileUpdated.goals, options.goals);
    });
  });

  describe("#delete", async () => {
    it("should delete a studentProfile", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const studentProfileDeleted = await thisService.Model.findByIdAndDelete(studentProfileCreated._id);
      assert.strictEqual(studentProfileDeleted._id.toString(), studentProfileCreated._id.toString());
    });
  });
});