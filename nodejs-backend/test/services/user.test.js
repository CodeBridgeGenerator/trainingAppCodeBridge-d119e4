const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("user service", async () => {
  let thisService;
  let userCreated;
  let usersServiceResults;
  let users;

  const organizationCreated = await app.service("organization").Model.create({"organizationName":"parentObjectId","name":"new value","domain":"new value","createdAt":"2026-07-05T16:42:38.697Z"});

  beforeEach(async () => {
    thisService = await app.service("user");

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
    assert.ok(thisService, "Registered the service (user)");
  });

  describe("#create", () => {
    const options = {"organizationName":`${organizationCreated._id}`,"name":"new value","domain":"new value","createdAt":"2026-07-05T16:42:38.697Z","fullName":"new value","email":"new value","role":"new value","isActive":true,"accessToken":"new value","refreshToken":"new value","tokenExpiredAt":"2026-07-05T16:42:38.697Z","lastSyncedAt":"2026-07-05T16:42:38.697Z"};

    beforeEach(async () => {
      userCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new user", () => {
      assert.strictEqual(userCreated.organizationName.toString(), options.organizationName.toString());
assert.strictEqual(userCreated.fullName, options.fullName);
assert.strictEqual(userCreated.email, options.email);
assert.strictEqual(userCreated.role, options.role);
assert.strictEqual(userCreated.isActive, options.isActive);
assert.strictEqual(userCreated.accessToken, options.accessToken);
assert.strictEqual(userCreated.refreshToken, options.refreshToken);
assert.strictEqual(userCreated.tokenExpiredAt.toISOString(), options.tokenExpiredAt);
assert.strictEqual(userCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(userCreated.lastSyncedAt.toISOString(), options.lastSyncedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a user by ID", async () => {
      const retrieved = await thisService.Model.findById(userCreated._id);
      assert.strictEqual(retrieved._id.toString(), userCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"organizationName":`${organizationCreated._id}`,"fullName":"updated value","email":"updated value","role":"updated value","isActive":false,"accessToken":"updated value","refreshToken":"updated value","tokenExpiredAt":"2026-07-05T16:42:38.697Z","createdAt":"2026-07-05T16:42:38.697Z","lastSyncedAt":"2026-07-05T16:42:38.697Z"};

    it("should update an existing user ", async () => {
      const userUpdated = await thisService.Model.findByIdAndUpdate(
        userCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(userUpdated.organizationName.toString(), options.organizationName.toString());
assert.strictEqual(userUpdated.fullName, options.fullName);
assert.strictEqual(userUpdated.email, options.email);
assert.strictEqual(userUpdated.role, options.role);
assert.strictEqual(userUpdated.isActive, options.isActive);
assert.strictEqual(userUpdated.accessToken, options.accessToken);
assert.strictEqual(userUpdated.refreshToken, options.refreshToken);
assert.strictEqual(userUpdated.tokenExpiredAt.toISOString(), options.tokenExpiredAt);
assert.strictEqual(userUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(userUpdated.lastSyncedAt.toISOString(), options.lastSyncedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a user", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("organization").Model.findByIdAndDelete(organizationCreated._id);;

      const userDeleted = await thisService.Model.findByIdAndDelete(userCreated._id);
      assert.strictEqual(userDeleted._id.toString(), userCreated._id.toString());
    });
  });
});