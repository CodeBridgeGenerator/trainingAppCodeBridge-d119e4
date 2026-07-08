const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("admin service", async () => {
  let thisService;
  let adminCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("admin");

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
    assert.ok(thisService, "Registered the service (admin)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","email":"new value","role":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.819Z","updatedAt":"2026-07-08T09:06:00.819Z"};

    beforeEach(async () => {
      adminCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new admin", () => {
      assert.strictEqual(adminCreated.fullName, options.fullName);
assert.strictEqual(adminCreated.email, options.email);
assert.strictEqual(adminCreated.role, options.role);
assert.strictEqual(adminCreated.passwordHash, options.passwordHash);
assert.strictEqual(adminCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(adminCreated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a admin by ID", async () => {
      const retrieved = await thisService.Model.findById(adminCreated._id);
      assert.strictEqual(retrieved._id.toString(), adminCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","email":"updated value","role":"updated value","passwordHash":"updated value","createdAt":"2026-07-08T09:06:00.819Z","updatedAt":"2026-07-08T09:06:00.819Z"};

    it("should update an existing admin ", async () => {
      const adminUpdated = await thisService.Model.findByIdAndUpdate(
        adminCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(adminUpdated.fullName, options.fullName);
assert.strictEqual(adminUpdated.email, options.email);
assert.strictEqual(adminUpdated.role, options.role);
assert.strictEqual(adminUpdated.passwordHash, options.passwordHash);
assert.strictEqual(adminUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(adminUpdated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a admin", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const adminDeleted = await thisService.Model.findByIdAndDelete(adminCreated._id);
      assert.strictEqual(adminDeleted._id.toString(), adminCreated._id.toString());
    });
  });
});