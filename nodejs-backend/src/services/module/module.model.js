
    module.exports = function (app) {
        const modelName = "module";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            courseName: { type:  String , comment: "Course Name, p, false, true, true, true, true, true, true, , , , ," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
orderIndex: { type: Number, comment: "Order Index, p_number, false, true, true, true, true, true, true, , , , ," },
status: { type: String , enum: ["Available","NotAvailable"], comment: "Status, dropdownArray, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
updatedAt: { type: Date, comment: "Updated At, calendar_12, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };