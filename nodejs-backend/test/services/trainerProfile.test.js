const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("trainerProfile service", async () => {
  let thisService;
  let trainerProfileCreated;
  let usersServiceResults;
  let users;

  

  beforeEach(async () => {
    thisService = await app.service("trainerProfile");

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
    assert.ok(thisService, "Registered the service (trainerProfile)");
  });

  describe("#create", () => {
    const options = {"fullName":"new value","bio":"new value","specialization":"new value","certifications":"new value","country":"new value","languagesSpoken":"new value"};

    beforeEach(async () => {
      trainerProfileCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new trainerProfile", () => {
      assert.strictEqual(trainerProfileCreated.fullName, options.fullName);
assert.strictEqual(trainerProfileCreated.bio, options.bio);
assert.strictEqual(trainerProfileCreated.specialization, options.specialization);
assert.strictEqual(trainerProfileCreated.certifications, options.certifications);
assert.strictEqual(trainerProfileCreated.country, options.country);
assert.strictEqual(trainerProfileCreated.languagesSpoken, options.languagesSpoken);
    });
  });

  describe("#get", () => {
    it("should retrieve a trainerProfile by ID", async () => {
      const retrieved = await thisService.Model.findById(trainerProfileCreated._id);
      assert.strictEqual(retrieved._id.toString(), trainerProfileCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"fullName":"updated value","bio":"updated value","specialization":"updated value","certifications":"updated value","country":"updated value","languagesSpoken":"updated value"};

    it("should update an existing trainerProfile ", async () => {
      const trainerProfileUpdated = await thisService.Model.findByIdAndUpdate(
        trainerProfileCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(trainerProfileUpdated.fullName, options.fullName);
assert.strictEqual(trainerProfileUpdated.bio, options.bio);
assert.strictEqual(trainerProfileUpdated.specialization, options.specialization);
assert.strictEqual(trainerProfileUpdated.certifications, options.certifications);
assert.strictEqual(trainerProfileUpdated.country, options.country);
assert.strictEqual(trainerProfileUpdated.languagesSpoken, options.languagesSpoken);
    });
  });

  describe("#delete", async () => {
    it("should delete a trainerProfile", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      ;

      const trainerProfileDeleted = await thisService.Model.findByIdAndDelete(trainerProfileCreated._id);
      assert.strictEqual(trainerProfileDeleted._id.toString(), trainerProfileCreated._id.toString());
    });
  });
});