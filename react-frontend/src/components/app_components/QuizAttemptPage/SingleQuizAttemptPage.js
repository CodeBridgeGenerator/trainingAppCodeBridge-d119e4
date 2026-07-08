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

import { Calendar } from 'primereact/calendar';

const SingleQuizAttemptPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [trainerName, setTrainerName] = useState([]);
const [quizName, setQuizName] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("quizAttempt")
            .get(urlParams.singleQuizAttemptId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"trainerName","quizName"] }})
            .then((res) => {
                set_entity(res || {});
                const trainerName = Array.isArray(res.trainerName)
            ? res.trainerName.map((elem) => ({ _id: elem._id, fullName: elem.fullName }))
            : res.trainerName
                ? [{ _id: res.trainerName._id, fullName: res.trainerName.fullName }]
                : [];
        setTrainerName(trainerName);
const quizName = Array.isArray(res.quizName)
            ? res.quizName.map((elem) => ({ _id: elem._id, title: elem.title }))
            : res.quizName
                ? [{ _id: res.quizName._id, title: res.quizName.title }]
                : [];
        setQuizName(quizName);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "QuizAttempt", type: "error", message: error.message || "Failed get quizAttempt" });
            });
    }, [props,urlParams.singleQuizAttemptId]);


    const goBack = () => {
        navigate("/app/quizAttempt");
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
                    <h3 className="m-0">Quiz Attempt</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>quizAttempt/{urlParams.singleQuizAttemptId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Score Achieved</label><p className="m-0 ml-3" >{Number(_entity?.scoreAchieved)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Is Passing</label><p className="m-0" ><i id="isPassing" className={`pi ${_entity?.isPassing?"pi-check": "pi-times"}`}  ></i></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Time Taken Mins</label><p className="m-0 ml-3" >{Number(_entity?.timeTakenMins)}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Answer</label><p className="m-0 ml-3" >{_entity?.answer}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Submitted At</label><p className="m-0 ml-3" ><Calendar id="submittedAt" value={new Date(_entity?.submittedAt)} disabled={true} hourFormat="24"  /></p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Trainer Name</label>
                    {trainerName.map((elem) => (
                        <Link key={elem._id} to={`/trainer/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullName}</p>
                            </div>
                        </Link>
                    ))}</div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600"> Quiz Name</label>
                    {quizName.map((elem) => (
                        <Link key={elem._id} to={`/quiz/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.title}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      


      <CommentsSection
        recordId={urlParams.singleQuizAttemptId}
        user={props.user}
        alert={props.alert}
        serviceName="quizAttempt"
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

export default connect(mapState, mapDispatch)(SingleQuizAttemptPage);
