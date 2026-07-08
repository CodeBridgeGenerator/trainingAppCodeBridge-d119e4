const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("liveSession service", async () => {
  let thisService;
  let liveSessionCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"courseName":"parentObjectId","trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.004Z","updatedAt":"2026-07-08T09:06:01.004Z","accountStatus":["new value"],"role":"new value"});
const coursesCreated = await app.service("courses").Model.create({"courseName":"parentObjectId","trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.004Z","updatedAt":"2026-07-08T09:06:01.004Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":["new value"],"timeSlot":"new value"});

  beforeEach(async () => {
    thisService = await app.service("liveSession");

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
    assert.ok(thisService, "Registered the service (liveSession)");
  });

  describe("#create", () => {
    const options = {"courseName":`${coursesCreated._id}`,"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:01.004Z","updatedAt":"2026-07-08T09:06:01.004Z","accountStatus":["new value"],"role":"new value","title":"new value","description":"new value","category":"new value","level":"new value","thumnailUrl":"new value","status":"new value","timeSlot":"new value","scheduledAt":"2026-07-08T09:06:01.004Z","startTime":"2026-07-08T09:06:01.004Z","endTime":"2026-07-08T09:06:01.004Z","durationMinutes":23,"meetingUrl":"new value","qrToken":"new value","qrExpiredAt":"2026-07-08T09:06:01.004Z"};

    beforeEach(async () => {
      liveSessionCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new liveSession", () => {
      assert.strictEqual(liveSessionCreated.courseName.toString(), options.courseName.toString());
assert.strictEqual(liveSessionCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(liveSessionCreated.title, options.title);
assert.strictEqual(liveSessionCreated.scheduledAt.toISOString(), options.scheduledAt);
assert.strictEqual(liveSessionCreated.startTime.toISOString(), options.startTime);
assert.strictEqual(liveSessionCreated.endTime.toISOString(), options.endTime);
assert.strictEqual(liveSessionCreated.durationMinutes, options.durationMinutes);
assert.strictEqual(liveSessionCreated.meetingUrl, options.meetingUrl);
assert.strictEqual(liveSessionCreated.qrToken, options.qrToken);
assert.strictEqual(liveSessionCreated.qrExpiredAt.toISOString(), options.qrExpiredAt);
assert.strictEqual(liveSessionCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a liveSession by ID", async () => {
      const retrieved = await thisService.Model.findById(liveSessionCreated._id);
      assert.strictEqual(retrieved._id.toString(), liveSessionCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"courseName":`${coursesCreated._id}`,"trainerName":`${trainerCreated._id}`,"title":"updated value","scheduledAt":"2026-07-08T09:06:01.004Z","startTime":"2026-07-08T09:06:01.004Z","endTime":"2026-07-08T09:06:01.004Z","durationMinutes":100,"meetingUrl":"updated value","qrToken":"updated value","qrExpiredAt":"2026-07-08T09:06:01.004Z","status":"updated value"};

    it("should update an existing liveSession ", async () => {
      const liveSessionUpdated = await thisService.Model.findByIdAndUpdate(
        liveSessionCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(liveSessionUpdated.courseName.toString(), options.courseName.toString());
assert.strictEqual(liveSessionUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(liveSessionUpdated.title, options.title);
assert.strictEqual(liveSessionUpdated.scheduledAt.toISOString(), options.scheduledAt);
assert.strictEqual(liveSessionUpdated.startTime.toISOString(), options.startTime);
assert.strictEqual(liveSessionUpdated.endTime.toISOString(), options.endTime);
assert.strictEqual(liveSessionUpdated.durationMinutes, options.durationMinutes);
assert.strictEqual(liveSessionUpdated.meetingUrl, options.meetingUrl);
assert.strictEqual(liveSessionUpdated.qrToken, options.qrToken);
assert.strictEqual(liveSessionUpdated.qrExpiredAt.toISOString(), options.qrExpiredAt);
assert.strictEqual(liveSessionUpdated.status, options.status);
    });
  });

  describe("#delete", async () => {
    it("should delete a liveSession", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("courses").Model.findByIdAndDelete(coursesCreated._id);;

      const liveSessionDeleted = await thisService.Model.findByIdAndDelete(liveSessionCreated._id);
      assert.strictEqual(liveSessionDeleted._id.toString(), liveSessionCreated._id.toString());
    });
  });
});