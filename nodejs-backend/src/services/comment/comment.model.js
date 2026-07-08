
    module.exports = function (app) {
        const modelName = "comment";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            threadsName: { type:  String , comment: "Threads Name, p, false, true, true, true, true, true, true, , , , ," },
authorName: { type: [Schema.Types.ObjectId], ref: "discussion_threads", description: "isArray", comment: "Author Name, multiselect, false, true, true, true, true, true, true, discussionThreads, discussion_threads, one-to-many, authorName," },
comment: { type:  String , comment: "Comment, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };