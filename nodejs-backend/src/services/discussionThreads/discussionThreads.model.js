
    module.exports = function (app) {
        const modelName = "discussion_threads";
        const mongooseClient = app.get("mongooseClient");
        const { Schema } = mongooseClient;
        const schema = new Schema(
          {
            courseName: { type: [Schema.Types.ObjectId], ref: "courses", description: "isArray", comment: "Course Name, multiselect, false, true, true, true, true, true, true, courses, courses, one-to-many, title," },
authorName: { type:  String , comment: "Author Name, p, false, true, true, true, true, true, true, , , , ," },
title: { type:  String , comment: "Title, p, false, true, true, true, true, true, true, , , , ," },
createdAt: { type: Date, comment: "Created At, p_date, false, true, true, true, true, true, true, , , , ," },
content: { type:  String , comment: "Content, p, false, true, true, true, true, true, true, , , , ," },

            createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
            updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
          }, { timestamps: true });
      
       
        if (mongooseClient.modelNames().includes(modelName)) {
          mongooseClient.deleteModel(modelName);
        }
        return mongooseClient.model(modelName, schema);
        
      };