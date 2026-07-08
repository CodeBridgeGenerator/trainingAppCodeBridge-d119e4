import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { classNames } from "primereact/utils";
import { Button } from "primereact/button";
import { TabView, TabPanel } from "primereact/tabview";
import { SplitButton } from "primereact/splitbutton";
import client from "../../../services/restClient";
import CommentsSection from "../../common/CommentsSection";
import ProjectLayout from "../../Layouts/ProjectLayout";

import UploadFilesToS3 from "../../../services/UploadFilesToS3";
import { Knob } from 'primereact/knob';

const SingleAssignmentSubmissionPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [trainerName, setTrainerName] = useState([]);
const [assignmentTitle, setAssignmentTitle] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("assignmentSubmission")
            .get(urlParams.singleAssignmentSubmissionId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"trainerName","assignmentTitle"] }})
            .then((res) => {
                set_entity(res || {});
                const trainerName = Array.isArray(res.trainerName)
            ? res.trainerName.map((elem) => ({ _id: elem._id, fullName: elem.fullName }))
            : res.trainerName
                ? [{ _id: res.trainerName._id, fullName: res.trainerName.fullName }]
                : [];
        setTrainerName(trainerName);
const assignmentTitle = Array.isArray(res.assignmentTitle)
            ? res.assignmentTitle.map((elem) => ({ _id: elem._id, assignmentTitle: elem.assignmentTitle }))
            : res.assignmentTitle
                ? [{ _id: res.assignmentTitle._id, assignmentTitle: res.assignmentTitle.assignmentTitle }]
                : [];
        setAssignmentTitle(assignmentTitle);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "AssignmentSubmission", type: "error", message: error.message || "Failed get assignmentSubmission" });
            });
    }, [props,urlParams.singleAssignmentSubmissionId]);


    const goBack = () => {
        navigate("/app/assignmentSubmission");
    };

      const toggleHelpSidebar = () => {
    setHelpSidebarVisible(!isHelpSidebarVisible);
  };

  const copyPageLink = () => {
    const currentUrl = window.location.href;

    navigator.clipboard
      .writeText(currentUrl)
      .then(() => {
        props.alert({
          title: "Link Copied",
          type: "success",
          message: "Page link copied to clipboard!",
        });
      })
      .catch((err) => {
        console.error("Failed to copy link: ", err);
        props.alert({
          title: "Error",
          type: "error",
          message: "Failed to copy page link.",
        });
      });
  };

    const menuItems = [
        {
            label: "Copy link",
            icon: "pi pi-copy",
            command: () => copyPageLink(),
        },
        {
            label: "Help",
            icon: "pi pi-question-circle",
            command: () => toggleHelpSidebar(),
        },
    ];

    return (
        <ProjectLayout>
        <div className="col-12 flex flex-column align-items-center">
            <div className="col-12">
                <div className="flex align-items-center justify-content-between">
                <div className="flex align-items-center">
                    <Button className="p-button-text" icon="pi pi-chevron-left" onClick={() => goBack()} />
                    <h3 className="m-0">Assignment Submission</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>assignmentSubmission/{urlParams.singleAssignmentSubmissionId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12"><label className="text-sm text-gray-600">File Assignment Upload</label><div className="m-0 ml-3" ><UploadFilesToS3 type={'single'}/></div></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Grade Given</label><p className="m-0 ml-3" >{Number(_entity?.gradeGiven)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Trainer Feedback</label><p className="m-0 ml-3" >{_entity?.trainerFeedback}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Plagiarism Score</label><p className="m-0 ml-3" ><Knob id="plagiarismScore" value={Number(_entity?.plagiarismScore)} /></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Trainer Name</label>
                    {trainerName.map((elem) => (
                        <Link key={elem._id} to={`/trainer/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullName}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Assignment Title</label>
                    {assignmentTitle.map((elem) => (
                        <Link key={elem._id} to={`/assignment/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.assignmentTitle}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleAssignmentSubmissionId}
        user={props.user}
        alert={props.alert}
        serviceName="assignmentSubmission"
      />
      <div
        id="rightsidebar"
        className={classNames("overlay-auto z-1 surface-overlay shadow-2 absolute right-0 w-20rem animation-duration-150 animation-ease-in-out", { "hidden" : !isHelpSidebarVisible })}
        style={{ top: "60px", height: "calc(100% - 60px)" }}
      >
        <div className="flex flex-column h-full p-4">
          <span className="text-xl font-medium text-900 mb-3">Help bar</span>
          <div className="border-2 border-dashed surface-border border-round surface-section flex-auto"></div>
        </div>
      </div>
      </div>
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

export default connect(mapState, mapDispatch)(SingleAssignmentSubmissionPage);
