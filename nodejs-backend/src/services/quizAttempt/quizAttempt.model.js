
    module.exports = function (app) {
        const modelName = "quiz_attempt";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
quizName: { type: [Schema.Types.ObjectId], ref: "quiz", description: "isArray", comment: " Quiz Name, multiselect, false, true, true, true, true, true, true, quiz, quiz, one-to-many, title," },
startedAt: { type: Date, comment: "Started At, p_date, false, true, true, true, true, true, true, , , , ," },
scoreAchieved: { type: Number, comment: "Score Achieved, p_number, false, true, true, true, true, true, true, , , , ," },
isPassing: { type: Boolean, required: false, comment: "Is Passing, checkbox, false, true, true, true, true, true, true, , , , ," },
timeTakenMins: { type: Number, max: 10000000, comment: "Time Taken Mins, p_number, false, true, true, true, true, true, true, , , , ," },
answer: { type:  String , maxLength: 150, index: true, trim: true, comment: "Answer, p, false, true, true, true, true, true, true, , , , ," },
submittedAt: { type: Date, comment: "Submitted At, calendar_12, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };