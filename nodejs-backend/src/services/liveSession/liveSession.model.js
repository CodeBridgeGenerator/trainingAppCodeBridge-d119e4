
    module.exports = function (app) {
        const modelName = "live_session";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
trainerName: { type: [Schema.Types.ObjectId], ref: "trainer", description: "isArray", comment: "Trainer Name, multiselect, false, true, true, true, true, true, true, trainer, trainer, one-to-many, fullName," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
scheduledAt: { type: Date, comment: "Scheduled At, p_date, false, true, true, true, true, true, true, , , , ," },
startTime: { type: Date, comment: "Start Time, calendar_timeonly, false, true, true, true, true, true, true, , , , ," },
endTime: { type: Date, comment: "End Time, calendar_timeonly, false, true, true, true, true, true, true, , , , ," },
durationMinutes: { type: Number, comment: "Duration Minutes, p_number, false, true, true, true, true, true, true, , , , ," },
meetingUrl: { type:  String , comment: "Meeting URL, p, false, true, true, true, true, true, true, , , , ," },
qrToken: { type:  String , comment: "Qr Token, p, false, true, true, true, true, true, true, , , , ," },
qrExpiredAt: { type: Date, comment: "Qr Expired At, calendar_12, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };