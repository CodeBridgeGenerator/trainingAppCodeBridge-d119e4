const organization = require("./organization/organization.service.js");
const admin = require("./admin/admin.service.js");
const trainer = require("./trainer/trainer.service.js");
const student = require("./student/student.service.js");
const courses = require("./courses/courses.service.js");
const module = require("./module/module.service.js");
const lessons = require("./lessons/lessons.service.js");
const quiz = require("./quiz/quiz.service.js");
const quizAttempt = require("./quizAttempt/quizAttempt.service.js");
const assignment = require("./assignment/assignment.service.js");
const assignmentSubmission = require("./assignmentSubmission/assignmentSubmission.service.js");
const classEnrollment = require("./classEnrollment/classEnrollment.service.js");
const liveSession = require("./liveSession/liveSession.service.js");
const attendance = require("./attendance/attendance.service.js");
const discussionThreads = require("./discussionThreads/discussionThreads.service.js");
const comment = require("./comment/comment.service.js");
const review = require("./review/review.service.js");
const studentProfile = require("./studentProfile/studentProfile.service.js");
const trainerProfile = require("./trainerProfile/trainerProfile.service.js");
const payment = require("./payment/payment.service.js");
const paymentMethod = require("./paymentMethod/paymentMethod.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(organization);
  app.configure(admin);
  app.configure(trainer);
  app.configure(student);
  app.configure(courses);
  app.configure(module);
  app.configure(lessons);
  app.configure(quiz);
  app.configure(quizAttempt);
  app.configure(assignment);
  app.configure(assignmentSubmission);
  app.configure(classEnrollment);
  app.configure(liveSession);
  app.configure(attendance);
  app.configure(discussionThreads);
  app.configure(comment);
  app.configure(review);
  app.configure(studentProfile);
  app.configure(trainerProfile);
  app.configure(payment);
  app.configure(paymentMethod);
    // ~cb-add-configure-service-name~
};
