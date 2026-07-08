const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("trainer service", async () => {
  let thisService;
  let trainerCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("trainer");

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
    assert.ok(thisService, "Registered the service (trainer)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.847Z","updatedAt":"2026-07-08T09:06:00.847Z","accountStatus":["new value"],"role":"new value"};

    beforeEach(async () => {
      trainerCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new trainer", () => {
      assert.strictEqual(trainerCreated.fullName, options.fullName);
assert.strictEqual(trainerCreated.email, options.email);
assert.strictEqual(trainerCreated.phoneNumber, options.phoneNumber);
assert.strictEqual(trainerCreated.profilePicture, options.profilePicture);
assert.strictEqual(trainerCreated.country, options.country);
assert.strictEqual(trainerCreated.passwordHash, options.passwordHash);
assert.strictEqual(trainerCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(trainerCreated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(trainerCreated.accountStatus, options.accountStatus);
assert.strictEqual(trainerCreated.role, options.role);
    });
  });

  describe("#get", () => {
    it("should retrieve a trainer by ID", async () => {
      const retrieved = await thisService.Model.findById(trainerCreated._id);
      assert.strictEqual(retrieved._id.toString(), trainerCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","email":"updated value","phoneNumber":"updated value","profilePicture":"updated value","country":"updated value","passwordHash":"updated value","createdAt":"2026-07-08T09:06:00.847Z","updatedAt":"2026-07-08T09:06:00.847Z","accountStatus":["updated value"],"role":"updated value"};

    it("should update an existing trainer ", async () => {
      const trainerUpdated = await thisService.Model.findByIdAndUpdate(
        trainerCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(trainerUpdated.fullName, options.fullName);
assert.strictEqual(trainerUpdated.email, options.email);
assert.strictEqual(trainerUpdated.phoneNumber, options.phoneNumber);
assert.strictEqual(trainerUpdated.profilePicture, options.profilePicture);
assert.strictEqual(trainerUpdated.country, options.country);
assert.strictEqual(trainerUpdated.passwordHash, options.passwordHash);
assert.strictEqual(trainerUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(trainerUpdated.updatedAt.toISOString(), options.updatedAt);
assert.strictEqual(trainerUpdated.accountStatus, options.accountStatus);
assert.strictEqual(trainerUpdated.role, options.role);
    });
  });

  describe("#delete", async () => {
    it("should delete a trainer", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const trainerDeleted = await thisService.Model.findByIdAndDelete(trainerCreated._id);
      assert.strictEqual(trainerDeleted._id.toString(), trainerCreated._id.toString());
    });
  });
});