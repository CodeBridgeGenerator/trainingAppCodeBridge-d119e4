
    module.exports = function (app) {
        const modelName = "payment";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            studentName: { type: [Schema.Types.ObjectId], ref: "student", description: "isArray", comment: "Student Name, multiselect, false, true, true, true, true, true, true, student, student, one-to-many, fullName," },
courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
amount: { type: Number, max: 10000000, comment: "Amount, currency, false, true, true, true, true, true, true, , , , ," },
currency: { type:  String , comment: "Currency, p, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
paidAt: { type: Date, comment: "Paid At, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };