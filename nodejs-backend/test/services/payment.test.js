const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("payment service", async () => {
  let thisService;
  let paymentCreated;
  let usersServiceResults;
  let users;

  const studentCreated = await app.service("student").Model.create({"studentName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:01.107Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.107Z","updatedAt":"2026-07-08T09:06:01.107Z","emailVerified":"new value","accountStatus":["new value"]});
const trainerCreated = await app.service("trainer").Model.create({"studentName":`${studentCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","dateOfBirth":"2026-07-08T09:06:01.107Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.107Z","updatedAt":"2026-07-08T09:06:01.107Z","emailVerified":"new value","accountStatus":["new value"],"courseName":"parentObjectId","trainerName":"parentObjectId","profilePicture":"new value","role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"studentName":`${studentCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","dateOfBirth":"2026-07-08T09:06:01.107Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.107Z","updatedAt":"2026-07-08T09:06:01.107Z","emailVerified":"new value","accountStatus":["new value"],"courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"profilePicture":"new value","role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("payment");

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
    assert.ok(thisService, "Registered the service (payment)");
  });

  describe("#create", () => {
    const options = {"studentName":`${studentCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","dateOfBirth":"2026-07-08T09:06:01.107Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.107Z","updatedAt":"2026-07-08T09:06:01.107Z","emailVerified":"new value","accountStatus":["new value"],"courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"profilePicture":"new value","role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":"new value","timeSlot":"new value","amount":23,"currency":"new value","paidAt":"2026-07-08T09:06:01.107Z"};

    beforeEach(async () => {
      paymentCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new payment", () => {
      assert.strictEqual(paymentCreated.studentName.toString(), options.studentName.toString());
assert.strictEqual(paymentCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(paymentCreated.amount, options.amount);
assert.strictEqual(paymentCreated.currency, options.currency);
assert.strictEqual(paymentCreated.status, options.status);
assert.strictEqual(paymentCreated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(paymentCreated.paidAt.toISOString(), options.paidAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a payment by ID", async () => {
      const retrieved = await thisService.Model.findById(paymentCreated._id);
      assert.strictEqual(retrieved._id.toString(), paymentCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"studentName":`${studentCreated._id}`,"courseName":`${coursesCreated._id}`,"amount":100,"currency":"updated value","status":"updated value","createdAt":"2026-07-08T09:06:01.107Z","paidAt":"2026-07-08T09:06:01.107Z"};

    it("should update an existing payment ", async () => {
      const paymentUpdated = await thisService.Model.findByIdAndUpdate(
        paymentCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(paymentUpdated.studentName.toString(), options.studentName.toString());
assert.strictEqual(paymentUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(paymentUpdated.amount, options.amount);
assert.strictEqual(paymentUpdated.currency, options.currency);
assert.strictEqual(paymentUpdated.status, options.status);
assert.strictEqual(paymentUpdated.createdAt.toISOString(), options.createdAt);
assert.strictEqual(paymentUpdated.paidAt.toISOString(), options.paidAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a payment", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("student").Model.findByIdAndDelete(studentCreated._id);
await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const paymentDeleted = await thisService.Model.findByIdAndDelete(paymentCreated._id);
      assert.strictEqual(paymentDeleted._id.toString(), paymentCreated._id.toString());
    });
  });
});