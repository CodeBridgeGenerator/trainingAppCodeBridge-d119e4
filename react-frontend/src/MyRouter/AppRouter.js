import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleOrganizationPage from "../components/app_components/OrganizationPage/SingleOrganizationPage";
import OrganizationProjectLayoutPage from "../components/app_components/OrganizationPage/OrganizationProjectLayoutPage";
import SingleAdminPage from "../components/app_components/AdminPage/SingleAdminPage";
import AdminProjectLayoutPage from "../components/app_components/AdminPage/AdminProjectLayoutPage";
import SingleTrainerPage from "../components/app_components/TrainerPage/SingleTrainerPage";
import TrainerProjectLayoutPage from "../components/app_components/TrainerPage/TrainerProjectLayoutPage";
import SingleStudentPage from "../components/app_components/StudentPage/SingleStudentPage";
import StudentProjectLayoutPage from "../components/app_components/StudentPage/StudentProjectLayoutPage";
import SingleCoursesPage from "../components/app_components/CoursesPage/SingleCoursesPage";
import CourseProjectLayoutPage from "../components/app_components/CoursesPage/CourseProjectLayoutPage";
import SingleModulePage from "../components/app_components/ModulePage/SingleModulePage";
import ModuleProjectLayoutPage from "../components/app_components/ModulePage/ModuleProjectLayoutPage";
import SingleLessonsPage from "../components/app_components/LessonsPage/SingleLessonsPage";
import LessonProjectLayoutPage from "../components/app_components/LessonsPage/LessonProjectLayoutPage";
import SingleQuizPage from "../components/app_components/QuizPage/SingleQuizPage";
import QuizProjectLayoutPage from "../components/app_components/QuizPage/QuizProjectLayoutPage";
import SingleQuizAttemptPage from "../components/app_components/QuizAttemptPage/SingleQuizAttemptPage";
import QuizAttemptProjectLayoutPage from "../components/app_components/QuizAttemptPage/QuizAttemptProjectLayoutPage";
import SingleAssignmentPage from "../components/app_components/AssignmentPage/SingleAssignmentPage";
import AssignmentProjectLayoutPage from "../components/app_components/AssignmentPage/AssignmentProjectLayoutPage";
import SingleAssignmentSubmissionPage from "../components/app_components/AssignmentSubmissionPage/SingleAssignmentSubmissionPage";
import AssignmentSubmissionProjectLayoutPage from "../components/app_components/AssignmentSubmissionPage/AssignmentSubmissionProjectLayoutPage";
import SingleClassEnrollmentPage from "../components/app_components/ClassEnrollmentPage/SingleClassEnrollmentPage";
import ClassEnrollmentProjectLayoutPage from "../components/app_components/ClassEnrollmentPage/ClassEnrollmentProjectLayoutPage";
import SingleLiveSessionPage from "../components/app_components/LiveSessionPage/SingleLiveSessionPage";
import LiveSessionProjectLayoutPage from "../components/app_components/LiveSessionPage/LiveSessionProjectLayoutPage";
import SingleAttendancePage from "../components/app_components/AttendancePage/SingleAttendancePage";
import AttendanceProjectLayoutPage from "../components/app_components/AttendancePage/AttendanceProjectLayoutPage";
import SingleDiscussionThreadsPage from "../components/app_components/DiscussionThreadsPage/SingleDiscussionThreadsPage";
import DiscussionThreadProjectLayoutPage from "../components/app_components/DiscussionThreadsPage/DiscussionThreadProjectLayoutPage";
import SingleCommentPage from "../components/app_components/CommentPage/SingleCommentPage";
import CommentProjectLayoutPage from "../components/app_components/CommentPage/CommentProjectLayoutPage";
import SingleReviewPage from "../components/app_components/ReviewPage/SingleReviewPage";
import ReviewProjectLayoutPage from "../components/app_components/ReviewPage/ReviewProjectLayoutPage";
import SingleStudentProfilePage from "../components/app_components/StudentProfilePage/SingleStudentProfilePage";
import StudentProfileProjectLayoutPage from "../components/app_components/StudentProfilePage/StudentProfileProjectLayoutPage";
import SingleTrainerProfilePage from "../components/app_components/TrainerProfilePage/SingleTrainerProfilePage";
import TrainerProfileProjectLayoutPage from "../components/app_components/TrainerProfilePage/TrainerProfileProjectLayoutPage";
import SinglePaymentPage from "../components/app_components/PaymentPage/SinglePaymentPage";
import PaymentProjectLayoutPage from "../components/app_components/PaymentPage/PaymentProjectLayoutPage";
import SinglePaymentMethodPage from "../components/app_components/PaymentMethodPage/SinglePaymentMethodPage";
import PaymentMethodProjectLayoutPage from "../components/app_components/PaymentMethodPage/PaymentMethodProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/organization/:singleOrganizationId" exact element={<SingleOrganizationPage />} />
<Route path="/organization" exact element={<OrganizationProjectLayoutPage />} />
<Route path="/admin/:singleAdminId" exact element={<SingleAdminPage />} />
<Route path="/admin" exact element={<AdminProjectLayoutPage />} />
<Route path="/trainer/:singleTrainerId" exact element={<SingleTrainerPage />} />
<Route path="/trainer" exact element={<TrainerProjectLayoutPage />} />
<Route path="/student/:singleStudentId" exact element={<SingleStudentPage />} />
<Route path="/student" exact element={<StudentProjectLayoutPage />} />
<Route path="/courses/:singleCoursesId" exact element={<SingleCoursesPage />} />
<Route path="/courses" exact element={<CourseProjectLayoutPage />} />
<Route path="/module/:singleModuleId" exact element={<SingleModulePage />} />
<Route path="/module" exact element={<ModuleProjectLayoutPage />} />
<Route path="/lessons/:singleLessonsId" exact element={<SingleLessonsPage />} />
<Route path="/lessons" exact element={<LessonProjectLayoutPage />} />
<Route path="/quiz/:singleQuizId" exact element={<SingleQuizPage />} />
<Route path="/quiz" exact element={<QuizProjectLayoutPage />} />
<Route path="/quizAttempt/:singleQuizAttemptId" exact element={<SingleQuizAttemptPage />} />
<Route path="/quizAttempt" exact element={<QuizAttemptProjectLayoutPage />} />
<Route path="/assignment/:singleAssignmentId" exact element={<SingleAssignmentPage />} />
<Route path="/assignment" exact element={<AssignmentProjectLayoutPage />} />
<Route path="/assignmentSubmission/:singleAssignmentSubmissionId" exact element={<SingleAssignmentSubmissionPage />} />
<Route path="/assignmentSubmission" exact element={<AssignmentSubmissionProjectLayoutPage />} />
<Route path="/classEnrollment/:singleClassEnrollmentId" exact element={<SingleClassEnrollmentPage />} />
<Route path="/classEnrollment" exact element={<ClassEnrollmentProjectLayoutPage />} />
<Route path="/liveSession/:singleLiveSessionId" exact element={<SingleLiveSessionPage />} />
<Route path="/liveSession" exact element={<LiveSessionProjectLayoutPage />} />
<Route path="/attendance/:singleAttendanceId" exact element={<SingleAttendancePage />} />
<Route path="/attendance" exact element={<AttendanceProjectLayoutPage />} />
<Route path="/discussionThreads/:singleDiscussionThreadsId" exact element={<SingleDiscussionThreadsPage />} />
<Route path="/discussionThreads" exact element={<DiscussionThreadProjectLayoutPage />} />
<Route path="/comment/:singleCommentId" exact element={<SingleCommentPage />} />
<Route path="/comment" exact element={<CommentProjectLayoutPage />} />
<Route path="/review/:singleReviewId" exact element={<SingleReviewPage />} />
<Route path="/review" exact element={<ReviewProjectLayoutPage />} />
<Route path="/studentProfile/:singleStudentProfileId" exact element={<SingleStudentProfilePage />} />
<Route path="/studentProfile" exact element={<StudentProfileProjectLayoutPage />} />
<Route path="/trainerProfile/:singleTrainerProfileId" exact element={<SingleTrainerProfilePage />} />
<Route path="/trainerProfile" exact element={<TrainerProfileProjectLayoutPage />} />
<Route path="/payment/:singlePaymentId" exact element={<SinglePaymentPage />} />
<Route path="/payment" exact element={<PaymentProjectLayoutPage />} />
<Route path="/paymentMethod/:singlePaymentMethodId" exact element={<SinglePaymentMethodPage />} />
<Route path="/paymentMethod" exact element={<PaymentMethodProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
