const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("quiz service", async () => {
  let thisService;
  let quizCreated;
  let usersServiceResults;
  let users;

  const moduleCreated = await app.service("module").Model.create({"lessonName":"parentObjectId","moduleName":"parentObjectId","courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.926Z","updatedAt":"2026-07-08T09:06:00.926Z"});
const lessonsCreated = await app.service("lessons").Model.create({"lessonName":"parentObjectId","moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.926Z","updatedAt":"2026-07-08T09:06:00.926Z","contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true});

  beforeEach(async () => {
    thisService = await app.service("quiz");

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
    assert.ok(thisService, "Registered the service (quiz)");
  });

  describe("#create", () => {
    const options = {"lessonName":`${lessonsCreated._id}`,"moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.926Z","updatedAt":"2026-07-08T09:06:00.926Z","contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true,"questionText":"new value","correctAnswerOption":"new value","timeLimitMinutes":23,"adaptiveDifficulty":true};

    beforeEach(async () => {
      quizCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new quiz", () => {
      assert.strictEqual(quizCreated.lessonName.toString(), options.lessonName.toString());
assert.strictEqual(quizCreated.title, options.title);
assert.strictEqual(quizCreated.questionText, options.questionText);
assert.strictEqual(quizCreated.correctAnswerOption, options.correctAnswerOption);
assert.strictEqual(quizCreated.passingScoreRequired, options.passingScoreRequired);
assert.strictEqual(quizCreated.timeLimitMinutes, options.timeLimitMinutes);
assert.strictEqual(quizCreated.adaptiveDifficulty, options.adaptiveDifficulty);
assert.strictEqual(quizCreated.adaptiveDifficulty, options.adaptiveDifficulty);
    });
  });

  describe("#get", () => {
    it("should retrieve a quiz by ID", async () => {
      const retrieved = await thisService.Model.findById(quizCreated._id);
      assert.strictEqual(retrieved._id.toString(), quizCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"lessonName":`${lessonsCreated._id}`,"title":"updated value","questionText":"updated value","correctAnswerOption":"updated value","passingScoreRequired":100,"timeLimitMinutes":100,"adaptiveDifficulty":false};

    it("should update an existing quiz ", async () => {
      const quizUpdated = await thisService.Model.findByIdAndUpdate(
        quizCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(quizUpdated.lessonName.toString(), options.lessonName.toString());
assert.strictEqual(quizUpdated.title, options.title);
assert.strictEqual(quizUpdated.questionText, options.questionText);
assert.strictEqual(quizUpdated.correctAnswerOption, options.correctAnswerOption);
assert.strictEqual(quizUpdated.passingScoreRequired, options.passingScoreRequired);
assert.strictEqual(quizUpdated.timeLimitMinutes, options.timeLimitMinutes);
assert.strictEqual(quizUpdated.adaptiveDifficulty, options.adaptiveDifficulty);
assert.strictEqual(quizUpdated.adaptiveDifficulty, options.adaptiveDifficulty);
    });
  });

  describe("#delete", async () => {
    it("should delete a quiz", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("module").Model.findByIdAndDelete(moduleCreated._id);
await app.service("lessons").Model.findByIdAndDelete(lessonsCreated._id);;

      const quizDeleted = await thisService.Model.findByIdAndDelete(quizCreated._id);
      assert.strictEqual(quizDeleted._id.toString(), quizCreated._id.toString());
    });
  });
});