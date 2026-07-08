const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("quizAttempt service", async () => {
  let thisService;
  let quizAttemptCreated;
  let usersServiceResults;
  let users;

  const trainerCreated = await app.service("trainer").Model.create({"trainerName":"parentObjectId","fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.939Z","updatedAt":"2026-07-08T09:06:00.939Z","accountStatus":["new value"],"role":"new value"});
const moduleCreated = await app.service("module").Model.create({"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.939Z","updatedAt":"2026-07-08T09:06:00.939Z","accountStatus":["new value"],"role":"new value","quizName":"parentObjectId","lessonName":"parentObjectId","moduleName":"parentObjectId","courseName":"new value","title":"new value","orderIndex":23,"status":["new value"]});
const lessonsCreated = await app.service("lessons").Model.create({"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.939Z","updatedAt":"2026-07-08T09:06:00.939Z","accountStatus":["new value"],"role":"new value","quizName":"parentObjectId","lessonName":"parentObjectId","moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true});
const quizCreated = await app.service("quiz").Model.create({"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.939Z","updatedAt":"2026-07-08T09:06:00.939Z","accountStatus":["new value"],"role":"new value","quizName":"parentObjectId","lessonName":`${lessonsCreated._id}`,"moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true,"questionText":"new value","correctAnswerOption":"new value","timeLimitMinutes":23,"adaptiveDifficulty":true});

  beforeEach(async () => {
    thisService = await app.service("quizAttempt");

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
    assert.ok(thisService, "Registered the service (quizAttempt)");
  });

  describe("#create", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"fullName":"new value","email":"new value","phoneNumber":"new value","profilePicture":"new value","country":"new value","passwordHash":"new value","createdAt":"2026-07-08T09:06:00.939Z","updatedAt":"2026-07-08T09:06:00.939Z","accountStatus":["new value"],"role":"new value","quizName":`${quizCreated._id}`,"lessonName":`${lessonsCreated._id}`,"moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true,"questionText":"new value","correctAnswerOption":"new value","timeLimitMinutes":23,"adaptiveDifficulty":true,"startedAt":"2026-07-08T09:06:00.939Z","scoreAchieved":23,"isPassing":true,"timeTakenMins":23,"answer":"new value","submittedAt":"2026-07-08T09:06:00.939Z"};

    beforeEach(async () => {
      quizAttemptCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new quizAttempt", () => {
      assert.strictEqual(quizAttemptCreated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(quizAttemptCreated.quizName.toString(), options.quizName.toString());
assert.strictEqual(quizAttemptCreated.startedAt.toISOString(), options.startedAt);
assert.strictEqual(quizAttemptCreated.scoreAchieved, options.scoreAchieved);
assert.strictEqual(quizAttemptCreated.isPassing, options.isPassing);
assert.strictEqual(quizAttemptCreated.isPassing, options.isPassing);
assert.strictEqual(quizAttemptCreated.timeTakenMins, options.timeTakenMins);
assert.strictEqual(quizAttemptCreated.answer, options.answer);
assert.strictEqual(quizAttemptCreated.submittedAt.toISOString(), options.submittedAt);
    });
  });

  describe("#get", () => {
    it("should retrieve a quizAttempt by ID", async () => {
      const retrieved = await thisService.Model.findById(quizAttemptCreated._id);
      assert.strictEqual(retrieved._id.toString(), quizAttemptCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"trainerName":`${trainerCreated._id}`,"quizName":`${quizCreated._id}`,"startedAt":"2026-07-08T09:06:00.939Z","scoreAchieved":100,"isPassing":false,"timeTakenMins":100,"answer":"updated value","submittedAt":"2026-07-08T09:06:00.939Z"};

    it("should update an existing quizAttempt ", async () => {
      const quizAttemptUpdated = await thisService.Model.findByIdAndUpdate(
        quizAttemptCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(quizAttemptUpdated.trainerName.toString(), options.trainerName.toString());
assert.strictEqual(quizAttemptUpdated.quizName.toString(), options.quizName.toString());
assert.strictEqual(quizAttemptUpdated.startedAt.toISOString(), options.startedAt);
assert.strictEqual(quizAttemptUpdated.scoreAchieved, options.scoreAchieved);
assert.strictEqual(quizAttemptUpdated.isPassing, options.isPassing);
assert.strictEqual(quizAttemptUpdated.isPassing, options.isPassing);
assert.strictEqual(quizAttemptUpdated.timeTakenMins, options.timeTakenMins);
assert.strictEqual(quizAttemptUpdated.answer, options.answer);
assert.strictEqual(quizAttemptUpdated.submittedAt.toISOString(), options.submittedAt);
    });
  });

  describe("#delete", async () => {
    it("should delete a quizAttempt", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("trainer").Model.findByIdAndDelete(trainerCreated._id);
await app.service("module").Model.findByIdAndDelete(moduleCreated._id);
await app.service("lessons").Model.findByIdAndDelete(lessonsCreated._id);
await app.service("quiz").Model.findByIdAndDelete(quizCreated._id);;

      const quizAttemptDeleted = await thisService.Model.findByIdAndDelete(quizAttemptCreated._id);
      assert.strictEqual(quizAttemptDeleted._id.toString(), quizAttemptCreated._id.toString());
    });
  });
});