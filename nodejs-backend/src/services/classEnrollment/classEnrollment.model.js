
    module.exports = function (app) {
        const modelName = "class_enrollment";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
enrollmentDate: { type: Date, comment: "Enrollment Date, p_date, false, true, true, true, true, true, true, , , , ," },
progress: { type: Number, comment: "Progress, progressBar, false, true, true, true, true, true, true, , , , ," },
courseStatus: { type:  String , comment: "Course Status, p, false, true, true, true, true, true, true, , , , ," },
finalGrade: { type: Number, max: 10000000, comment: "Final Grade, p_number, false, true, true, true, true, true, true, , , , ," },
completedAt: { type: Date, comment: "Completed At, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };