const assert = require("assert");
const app = require("../../src/app");

let usersRefData = [
  {
    name: "Standard User",
    email: "standard@example.com",
    password: "password",
  },
];

describe("lessons service", async () => {
  let thisService;
  let lessonCreated;
  let usersServiceResults;
  let users;

  const moduleCreated = await app.service("module").Model.create({"moduleName":"parentObjectId","courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.910Z","updatedAt":"2026-07-08T09:06:00.910Z"});

  beforeEach(async () => {
    thisService = await app.service("lessons");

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
    assert.ok(thisService, "Registered the service (lessons)");
  });

  describe("#create", () => {
    const options = {"moduleName":`${moduleCreated._id}`,"courseName":"new value","title":"new value","orderIndex":23,"status":["new value"],"createdAt":"2026-07-08T09:06:00.910Z","updatedAt":"2026-07-08T09:06:00.910Z","contentType":"new value","contentUrl":"new value","durationSeconds":23,"passingScoreRequired":23,"lessonsOrder":23,"isDownloadable":true};

    beforeEach(async () => {
      lessonCreated = await thisService.Model.create({...options, ...users});
    });

    it("should create a new lesson", () => {
      assert.strictEqual(lessonCreated.moduleName.toString(), options.moduleName.toString());
assert.strictEqual(lessonCreated.title, options.title);
assert.strictEqual(lessonCreated.contentType, options.contentType);
assert.strictEqual(lessonCreated.contentUrl, options.contentUrl);
assert.strictEqual(lessonCreated.durationSeconds, options.durationSeconds);
assert.strictEqual(lessonCreated.orderIndex, options.orderIndex);
assert.strictEqual(lessonCreated.passingScoreRequired, options.passingScoreRequired);
assert.strictEqual(lessonCreated.lessonsOrder, options.lessonsOrder);
assert.strictEqual(lessonCreated.isDownloadable, options.isDownloadable);
assert.strictEqual(lessonCreated.isDownloadable, options.isDownloadable);
    });
  });

  describe("#get", () => {
    it("should retrieve a lesson by ID", async () => {
      const retrieved = await thisService.Model.findById(lessonCreated._id);
      assert.strictEqual(retrieved._id.toString(), lessonCreated._id.toString());
    });
  });

  describe("#update", () => {
    const options = {"moduleName":`${moduleCreated._id}`,"title":"updated value","contentType":"updated value","contentUrl":"updated value","durationSeconds":100,"orderIndex":100,"passingScoreRequired":100,"lessonsOrder":100,"isDownloadable":false};

    it("should update an existing lesson ", async () => {
      const lessonUpdated = await thisService.Model.findByIdAndUpdate(
        lessonCreated._id, 
        options, 
        { new: true } // Ensure it returns the updated doc
      );
      assert.strictEqual(lessonUpdated.moduleName.toString(), options.moduleName.toString());
assert.strictEqual(lessonUpdated.title, options.title);
assert.strictEqual(lessonUpdated.contentType, options.contentType);
assert.strictEqual(lessonUpdated.contentUrl, options.contentUrl);
assert.strictEqual(lessonUpdated.durationSeconds, options.durationSeconds);
assert.strictEqual(lessonUpdated.orderIndex, options.orderIndex);
assert.strictEqual(lessonUpdated.passingScoreRequired, options.passingScoreRequired);
assert.strictEqual(lessonUpdated.lessonsOrder, options.lessonsOrder);
assert.strictEqual(lessonUpdated.isDownloadable, options.isDownloadable);
assert.strictEqual(lessonUpdated.isDownloadable, options.isDownloadable);
    });
  });

  describe("#delete", async () => {
    it("should delete a lesson", async () => {
      await app
        .service("users")
        .Model.findByIdAndDelete(usersServiceResults._id);

      await app.service("module").Model.findByIdAndDelete(moduleCreated._id);;

      const lessonDeleted = await thisService.Model.findByIdAndDelete(lessonCreated._id);
      assert.strictEqual(lessonDeleted._id.toString(), lessonCreated._id.toString());
    });
  });
});