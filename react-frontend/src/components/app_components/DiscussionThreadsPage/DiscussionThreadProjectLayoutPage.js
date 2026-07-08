import React from "react";
import ProjectLayout from "../../Layouts/ProjectLayout";
import { connect } from "react-redux";
import DiscussionThreadsPage from "./DiscussionThreadsPage";

const DiscussionThreadProjectLayoutPage = (props) => {
  return (
    <ProjectLayout>
      <DiscussionThreadsPage />
    </ProjectLayout>
  );
};

const mapState = (state) => {
  const { user, isLoggedIn } = state.auth;
  return { user, isLoggedIn };
};

const mapDispatch = (dispatch) => ({
  alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(DiscussionThreadProjectLayoutPage);