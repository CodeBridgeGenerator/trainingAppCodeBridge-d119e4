
    module.exports = function (app) {
        const modelName = "quiz";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            lessonName: { type: [Schema.Types.ObjectId], ref: "lessons", description: "isArray", comment: "Lesson Name, multiselect, false, true, true, true, true, true, true, lessons, lessons, one-to-many, title," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
questionText: { type:  String , comment: "Question Text, p, false, true, true, true, true, true, true, , , , ," },
correctAnswerOption: { type:  String , comment: "Correct Answer Option, p, false, true, true, true, true, true, true, , , , ," },
passingScoreRequired: { type: Number, comment: "Passing Score Required, p_number, false, true, true, true, true, true, true, , , , ," },
timeLimitMinutes: { type: Number, comment: "Time Limit Minutes, p_number, false, true, true, true, true, true, true, , , , ," },
adaptiveDifficulty: { type: Boolean, required: false, comment: "Adaptive Difficulty, switch, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };