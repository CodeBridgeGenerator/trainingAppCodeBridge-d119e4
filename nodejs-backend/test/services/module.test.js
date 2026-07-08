const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("module service", async () => {
  let thisService;
  let moduleCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("module");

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
    assert.ok(thisService, "Registered the service (module)");
  });

  describe("#create", () => {
    const options = {"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.897Z","updatedAt":"2026-07-08T09:06:00.897Z"};

    beforeEach(async () => {
      moduleCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new module", () => {
      assert.strictEqual(moduleCreated.courseName, options.courseName);
assert.strictEqual(moduleCreated.title, options.title);
assert.strictEqual(moduleCreated.orderIndex, options.orderIndex);
assert.strictEqual(moduleCreated.status, options.status);
assert.strictEqual(moduleCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(moduleCreated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a module by ID", async () => {
      const retrieved = await thisService.Model.findById(moduleCreated._id);
      assert.strictEqual(retrieved._id.toString(), moduleCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"courseName":"updated value","title":"updated value","orderIndex":100,"status":["updated value"],"createdAt":"2026-07-08T09:06:00.897Z","updatedAt":"2026-07-08T09:06:00.897Z"};

    it("should update an existing module ", async () => {
      const moduleUpdated = await thisService.Model.findByIdAndUpdate(
        moduleCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(moduleUpdated.courseName, options.courseName);
assert.strictEqual(moduleUpdated.title, options.title);
assert.strictEqual(moduleUpdated.orderIndex, options.orderIndex);
assert.strictEqual(moduleUpdated.status, options.status);
assert.strictEqual(moduleUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(moduleUpdated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a module", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const moduleDeleted = await thisService.Model.findByIdAndDelete(moduleCreated._id);
      assert.strictEqual(moduleDeleted._id.toString(), moduleCreated._id.toString());
    });
  });
});