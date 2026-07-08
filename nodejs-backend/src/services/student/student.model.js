
    module.exports = function (app) {
        const modelName = "student";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , comment: "Email, p, false, true, true, true, true, true, true, , , , ," },
phoneNumber: { type: Number, max: 1000000, comment: "Phone Number, p_number, false, true, true, true, true, true, true, , , , ," },
dateOfBirth: { type: Date, comment: "Date Of Birth, p_calendar, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , comment: "Country, p, false, true, true, true, true, true, true, , , , ," },
githubUsername: { type:  String , comment: "Github Username, p, false, true, true, true, true, true, true, , , , ," },
passwordHash: { type:  String , comment: "Password Hash, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
updatedAt: { type: Date, comment: "Updated At, calendar_12, false, true, true, true, true, true, true, , , , ," },
emailVerified: { type:  String , comment: "Email Verified, p, false, true, true, true, true, true, true, , , , ," },
accountStatus: { type: String , enum: ["Active","NotActive"], comment: "Account Status, dropdownArray, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };