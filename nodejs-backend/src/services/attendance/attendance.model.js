
    module.exports = function (app) {
        const modelName = "attendance";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            studentName: { type: [Schema.Types.ObjectId], ref: "student", description: "isArray", comment: "Student Name, multiselect, false, true, true, true, true, true, true, student, student, one-to-many, fullName," },
checkInTime: { type: Date, comment: "Check In Time, calendar_12, false, true, true, true, true, true, true, , , , ," },
checkInMethod: { type:  String , comment: "Check In Method, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };