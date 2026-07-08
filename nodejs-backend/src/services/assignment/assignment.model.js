
    module.exports = function (app) {
        const modelName = "assignment";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            assignmentTitle: { type:  String , comment: "Assignment Title, p, false, true, true, true, true, true, true, , , , ," },
courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
description: { type:  String , comment: "Description, p, false, true, true, true, true, true, true, , , , ," },
dueDate: { type: Date, comment: "Due Date, p_date, false, true, true, true, true, true, true, , , , ," },
submissionContent: { type:  [Schema.Types.ObjectId], ref: "document_storages" , comment: "Submission Content, file_upload, false, true, true, true, true, true, true, , , , ," },
submittedAt: { type: Date, comment: "Submitted At, p_date, false, true, true, true, true, true, true, , , , ," },
score: { type: Number, comment: "Score, p_number, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };