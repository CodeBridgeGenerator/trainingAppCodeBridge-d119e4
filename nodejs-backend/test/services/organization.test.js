const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("organization service", async () => {
  let thisService;
  let organizationCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("organization");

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
    assert.ok(thisService, "Registered the service (organization)");
  });

  describe("#create", () => {
    const options = {"name":"new value","domain":"new value","address":"new value","city":"new value","country":"new value","industry":"new value","createdAt":"2026-07-08T09:06:00.786Z","updatedAt":"2026-07-08T09:06:00.786Z"};

    beforeEach(async () => {
      organizationCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new organization", () => {
      assert.strictEqual(organizationCreated.name, options.name);
assert.strictEqual(organizationCreated.domain, options.domain);
assert.strictEqual(organizationCreated.address, options.address);
assert.strictEqual(organizationCreated.city, options.city);
assert.strictEqual(organizationCreated.country, options.country);
assert.strictEqual(organizationCreated.industry, options.industry);
assert.strictEqual(organizationCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(organizationCreated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a organization by ID", async () => {
      const retrieved = await thisService.Model.findById(organizationCreated._id);
      assert.strictEqual(retrieved._id.toString(), organizationCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"name":"updated value","domain":"updated value","address":"updated value","city":"updated value","country":"updated value","industry":"updated value","createdAt":"2026-07-08T09:06:00.786Z","updatedAt":"2026-07-08T09:06:00.786Z"};

    it("should update an existing organization ", async () => {
      const organizationUpdated = await thisService.Model.findByIdAndUpdate(
        organizationCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(organizationUpdated.name, options.name);
assert.strictEqual(organizationUpdated.domain, options.domain);
assert.strictEqual(organizationUpdated.address, options.address);
assert.strictEqual(organizationUpdated.city, options.city);
assert.strictEqual(organizationUpdated.country, options.country);
assert.strictEqual(organizationUpdated.industry, options.industry);
assert.strictEqual(organizationUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(organizationUpdated.updatedAt.toISOString(), options.updatedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a organization", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const organizationDeleted = await thisService.Model.findByIdAndDelete(organizationCreated._id);
      assert.strictEqual(organizationDeleted._id.toString(), organizationCreated._id.toString());
    });
  });
});