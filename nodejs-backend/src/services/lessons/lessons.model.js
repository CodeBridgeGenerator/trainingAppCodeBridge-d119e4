
    module.exports = function (app) {
        const modelName = "lessons";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            moduleName: { type: [Schema.Types.ObjectId], ref: "module", description: "isArray", comment: "Module Name, multiselect, false, true, true, true, true, true, true, module, module, one-to-many, title," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
contentType: { type:  String , comment: "Content Type, p, false, true, true, true, true, true, true, , , , ," },
contentUrl: { type:  String , comment: "Content URL, p, false, true, true, true, true, true, true, , , , ," },
durationSeconds: { type: Number, max: 10000000, comment: "Duration Seconds, p_number, false, true, true, true, true, true, true, , , , ," },
orderIndex: { type: Number, max: 10000000, comment: "Order Index, p_number, false, true, true, true, true, true, true, , , , ," },
passingScoreRequired: { type: Number, comment: "Passing Score Required, p_number, false, true, true, true, true, true, true, , , , ," },
lessonsOrder: { type: Number, comment: "Lessons Order, p_number, false, true, true, true, true, true, true, , , , ," },
isDownloadable: { type: Boolean, required: false, comment: "Is Downloadable, switch, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };