
    module.exports = function (app) {
        const modelName = "payment_method";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            orderName: { type: [Schema.Types.ObjectId], ref: "student", description: "isArray", comment: "Order Name, multiselect, false, true, true, true, true, true, true, student, student, one-to-many, fullName," },
gateaway: { type:  String , comment: "Gateaway, p, false, true, true, true, true, true, true, , , , ," },
gateawayTransactionNumber: { type:  String , comment: "Gateaway Transaction Number, p, false, true, true, true, true, true, true, , , , ," },
amount: { type: Number, max: 10000000, comment: "Amount, p_number, false, true, true, true, true, true, true, , , , ," },
status: { type:  String , comment: "Status, p, false, true, true, true, true, true, true, , , , ," },
paymentDate: { type: Date, comment: "Payment Date, calendar_12, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };