
    module.exports = function (app) {
        const modelName = "student_profile";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
bio: { type:  String , comment: "Bio, p, false, true, true, true, true, true, true, , , , ," },
enrollment: { type:  String , comment: "Enrollment, p, false, true, true, true, true, true, true, , , , ," },
goals: { type:  String , comment: "Goals, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };