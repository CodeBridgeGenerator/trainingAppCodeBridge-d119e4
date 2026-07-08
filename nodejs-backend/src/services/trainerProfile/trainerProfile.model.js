
    module.exports = function (app) {
        const modelName = "trainer_profile";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
bio: { type:  String , comment: "Bio, p, false, true, true, true, true, true, true, , , , ," },
specialization: { type:  String , comment: "Specialization, p, false, true, true, true, true, true, true, , , , ," },
certifications: { type:  String , comment: "Certifications, p, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , comment: "Country, p, false, true, true, true, true, true, true, , , , ," },
languagesSpoken: { type:  String , comment: "Languages Spoken, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };