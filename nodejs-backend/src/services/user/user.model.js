
    module.exports = function (app) {
        const modelName = "user";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            organizationName: { type: [Schema.Types.ObjectId], ref: "organization", description: "isArray", comment: "Organization Name, multiselect, false, true, true, true, true, true, true, organization, organization, one-to-many, name," },
fullName: { type:  String , maxLength: 150, index: true, trim: true, comment: "Full Name, p, false, true, true, true, true, true, true, , , , ," },
email: { type:  String , comment: "Email, p, false, true, true, true, true, true, true, , , , ," },
role: { type:  String , comment: "Role, p, false, true, true, true, true, true, true, , , , ," },
isActive: { type: [Boolean], required: false, description: "isArray", comment: "Is Active, switch, false, true, true, true, true, true, true, , , , ," },
accessToken: { type:  String , comment: "Access Token, p, false, true, true, true, true, true, true, , , , ," },
refreshToken: { type:  String , comment: "Refresh Token, p, false, true, true, true, true, true, true, , , , ," },
tokenExpiredAt: { type: Date, comment: "Token Expired At, p_date, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
lastSyncedAt: { type: Date, comment: "Last Synced At, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };