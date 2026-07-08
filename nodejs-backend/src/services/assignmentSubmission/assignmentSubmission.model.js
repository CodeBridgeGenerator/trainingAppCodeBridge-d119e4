
    module.exports = function (app) {
        const modelName = "assignment_submission";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
assignmentTitle: { type: [Schema.Types.ObjectId], ref: "assignment", description: "isArray", comment: "Assignment Title, multiselect, false, true, true, true, true, true, true, assignment, assignment, one-to-many, assignmentTitle," },
submissionDate: { type: Date, comment: "Submission Date, p_date, false, true, true, true, true, true, true, , , , ," },
fileAssignmentUpload: { type:  [Schema.Types.ObjectId], ref: "document_storages" , comment: "File Assignment Upload, file_upload, false, true, true, true, true, true, true, , , , ," },
gradeGiven: { type: Number, comment: "Grade Given, p_number, false, true, true, true, true, true, true, , , , ," },
trainerFeedback: { type:  String , comment: "Trainer Feedback, p, false, true, true, true, true, true, true, , , , ," },
plagiarismScore: { type: Number, comment: "Plagiarism Score, knob, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };