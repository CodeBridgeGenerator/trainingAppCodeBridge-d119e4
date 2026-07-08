const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("attendance service", async () => {
  let thisService;
  let attendanceCreated;
  let usersServiceResults;
  let users;

  const studentCreated = await app.service("student").Model.create({"studentName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:01.022Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.022Z","updatedAt":"2026-07-08T09:06:01.022Z","emailVerified":"new value","accountStatus":["new value"]});

  beforeEach(async () => {
    thisService = await app.service("attendance");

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
    assert.ok(thisService, "Registered the service (attendance)");
  });

  describe("#create", () => {
    const options = {"studentName":`${studentCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":23,"dateOfBirth":"2026-07-08T09:06:01.022Z","country":"new value","githubUsername":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.022Z","updatedAt":"2026-07-08T09:06:01.022Z","emailVerified":"new value","accountStatus":["new value"],"checkInTime":"2026-07-08T09:06:01.022Z","checkInMethod":"new value","status":"new value"};

    beforeEach(async () => {
      attendanceCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new attendance", () => {
      assert.strictEqual(attendanceCreated.studentName.toString(), options.studentName.toString());
assert.strictEqual(attendanceCreated.checkInTime.toISOString(), options.checkInTime);
assert.strictEqual(attendanceCreated.checkInMethod, options.checkInMethod);
assert.strictEqual(attendanceCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a attendance by ID", async () => {
      const retrieved = await thisService.Model.findById(attendanceCreated._id);
      assert.strictEqual(retrieved._id.toString(), attendanceCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"studentName":`${studentCreated._id}`,"checkInTime":"2026-07-08T09:06:01.022Z","checkInMethod":"updated value","status":"updated value"};

    it("should update an existing attendance ", async () => {
      const attendanceUpdated = await thisService.Model.findByIdAndUpdate(
        attendanceCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(attendanceUpdated.studentName.toString(), options.studentName.toString());
assert.strictEqual(attendanceUpdated.checkInTime.toISOString(), options.checkInTime);
assert.strictEqual(attendanceUpdated.checkInMethod, options.checkInMethod);
assert.strictEqual(attendanceUpdated.status, options.status);
    });
  });

  describe("#delete", async () => {
    it("should delete a attendance", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("student").Model.findByIdAndDelete(studentCreated._id);;

      const attendanceDeleted = await thisService.Model.findByIdAndDelete(attendanceCreated._id);
      assert.strictEqual(attendanceDeleted._id.toString(), attendanceCreated._id.toString());
    });
  });
});