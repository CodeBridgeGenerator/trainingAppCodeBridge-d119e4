const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("paymentMethod service", async () => {
  let thisService;
  let paymentMethodCreated;
  let usersServiceResults;
  let users;

  const studentCreated = await app.service("student").Model.create({"orderName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:01.120Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.120Z","updatedAt":"2026-07-08T09:06:01.120Z","emailVerified":"new value","accountStatus":["new value"]});

  beforeEach(async () => {
    thisService = await app.service("paymentMethod");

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
    assert.ok(thisService, "Registered the service (paymentMethod)");
  });

  describe("#create", () => {
    const options = {"orderName":`${studentCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:01.120Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.120Z","updatedAt":"2026-07-08T09:06:01.120Z","emailVerified":"new value","accountStatus":["new value"],"gateaway":"new value","gateawayTransactionNumber":"new value","amount":23,"status":"new value","paymentDate":"2026-07-08T09:06:01.120Z"};

    beforeEach(async () => {
      paymentMethodCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new paymentMethod", () => {
      assert.strictEqual(paymentMethodCreated.orderName.toString(), options.orderName.toString());
assert.strictEqual(paymentMethodCreated.gateaway, options.gateaway);
assert.strictEqual(paymentMethodCreated.gateawayTransactionNumber, options.gateawayTransactionNumber);
assert.strictEqual(paymentMethodCreated.amount, options.amount);
assert.strictEqual(paymentMethodCreated.status, options.status);
assert.strictEqual(paymentMethodCreated.paymentDate.toISOString(), options.paymentDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a paymentMethod by ID", async () => {
      const retrieved = await thisService.Model.findById(paymentMethodCreated._id);
      assert.strictEqual(retrieved._id.toString(), paymentMethodCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"orderName":`${studentCreated._id}`,"gateaway":"updated value","gateawayTransactionNumber":"updated value","amount":100,"status":"updated value","paymentDate":"2026-07-08T09:06:01.120Z"};

    it("should update an existing paymentMethod ", async () => {
      const paymentMethodUpdated = await thisService.Model.findByIdAndUpdate(
        paymentMethodCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(paymentMethodUpdated.orderName.toString(), options.orderName.toString());
assert.strictEqual(paymentMethodUpdated.gateaway, options.gateaway);
assert.strictEqual(paymentMethodUpdated.gateawayTransactionNumber, options.gateawayTransactionNumber);
assert.strictEqual(paymentMethodUpdated.amount, options.amount);
assert.strictEqual(paymentMethodUpdated.status, options.status);
assert.strictEqual(paymentMethodUpdated.paymentDate.toISOString(), options.paymentDate);
    });
  });

  describe("#delete", async () => {
    it("should delete a paymentMethod", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("student").Model.findByIdAndDelete(studentCreated._id);;

      const paymentMethodDeleted = await thisService.Model.findByIdAndDelete(paymentMethodCreated._id);
      assert.strictEqual(paymentMethodDeleted._id.toString(), paymentMethodCreated._id.toString());
    });
  });
});