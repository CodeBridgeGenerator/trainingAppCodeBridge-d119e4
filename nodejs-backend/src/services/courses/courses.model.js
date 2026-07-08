
    module.exports = function (app) {
        const modelName = "courses";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
description: { type:  String , comment: "Description, p, false, true, true, true, true, true, true, , , , ," },
category: { type:  String , comment: "Category, p, false, true, true, true, true, true, true, , , , ," },
level: { type:  String , comment: "Level, p, false, true, true, true, true, true, true, , , , ," },
thumnailUrl: { type:  String , comment: "Thumnail Url, p, false, true, true, true, true, true, true, , , , ," },
status: { type: String , enum: ["Available","NotAvailable"], comment: "Status, dropdownArray, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
updatedAt: { type: Date, comment: "Updated At, calendar_12, false, true, true, true, true, true, true, , , , ," },
timeSlot: { type:  String , maxLength: 150, index: true, trim: true, comment: "Time Slot, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };