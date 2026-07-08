
    module.exports = function (app) {
        const modelName = "review";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
rating: { type: Number, comment: "Rating, rating, false, true, true, true, true, true, true, , , , ," },
comment: { type:  String , comment: "Comment, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };