
    module.exports = function (app) {
        const modelName = "trainer";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            fullName: { type:  String , comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , comment: "Email, p, false, true, true, true, true, true, true, , , , ," },
phoneNumber: { type:  String , comment: "Phone Number, p, false, true, true, true, true, true, true, , , , ," },
profilePicture: { type:  [Schema.Types.ObjectId], ref: "document_storages" , comment: "Profile Picture, file_upload, false, true, true, true, true, true, true, , , , ," },
country: { type:  String , comment: "Country, p, false, true, true, true, true, true, true, , , , ," },
passwordHash: { type:  String , comment: "Password Hash, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
updatedAt: { type: Date, comment: "Updated At, calendar_12, false, true, true, true, true, true, true, , , , ," },
accountStatus: { type: String , enum: ["Active","NotActive"], comment: "Account Status, dropdownArray, false, true, true, true, true, true, true, , , , ," },
role: { type:  String , comment: "Role, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };