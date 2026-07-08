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

import AssignmentPage from "../AssignmentPage/AssignmentPage";
import ClassEnrollmentPage from "../ClassEnrollmentPage/ClassEnrollmentPage";
import LiveSessionPage from "../LiveSessionPage/LiveSessionPage";
import DiscussionThreadsPage from "../DiscussionThreadsPage/DiscussionThreadsPage";
import ReviewPage from "../ReviewPage/ReviewPage";
import PaymentPage from "../PaymentPage/PaymentPage";
import { Calendar } from 'primereact/calendar';

const SingleCoursesPage = (props) => {
    const navigate = useNavigate();
    const urlParams = useParams();
    const [_entity, set_entity] = useState({});
  const [isHelpSidebarVisible, setHelpSidebarVisible] = useState(false);

    const [trainerName, setTrainerName] = useState([]);

    useEffect(() => {
        //on mount
        client
            .service("courses")
            .get(urlParams.singleCoursesId, { query: { $populate: [            {
                path: "createdBy",
                service: "users",
                select: ["name"],
              },{
                path: "updatedBy",
                service: "users",
                select: ["name"],
              },"trainerName"] }})
            .then((res) => {
                set_entity(res || {});
                const trainerName = Array.isArray(res.trainerName)
            ? res.trainerName.map((elem) => ({ _id: elem._id, fullName: elem.fullName }))
            : res.trainerName
                ? [{ _id: res.trainerName._id, fullName: res.trainerName.fullName }]
                : [];
        setTrainerName(trainerName);
            })
            .catch((error) => {
                console.log({ error });
                props.alert({ title: "Courses", type: "error", message: error.message || "Failed get courses" });
            });
    }, [props,urlParams.singleCoursesId]);


    const goBack = () => {
        navigate("/app/courses");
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
                    <h3 className="m-0">Courses</h3>
                    <SplitButton
                        model={menuItems.filter(
                        (m) => !(m.icon === "pi pi-trash" && items?.length === 0),
                        )}
                        dropdownIcon="pi pi-ellipsis-h"
                        buttonClassName="hidden"
                        menuButtonClassName="ml-1 p-button-text"
                    />
                </div>
                
                {/* <p>courses/{urlParams.singleCoursesId}</p> */}
            </div>
            <div className="card w-full">
                <div className="grid ">

            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Title</label><p className="m-0 ml-3" >{_entity?.title}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Description</label><p className="m-0 ml-3" >{_entity?.description}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Category</label><p className="m-0 ml-3" >{_entity?.category}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Level</label><p className="m-0 ml-3" >{_entity?.level}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Thumnail Url</label><p className="m-0 ml-3" >{_entity?.thumnailUrl}</p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Updated At</label><p className="m-0 ml-3" ><Calendar id="updatedAt" value={new Date(_entity?.updatedAt)} disabled={true} hourFormat="24"  /></p></div>
<div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Time Slot</label><p className="m-0 ml-3" >{_entity?.timeSlot}</p></div>
            <div className="col-12 md:col-6 lg:col-3"><label className="text-sm text-gray-600">Trainer Name</label>
                    {trainerName.map((elem) => (
                        <Link key={elem._id} to={`/trainer/${elem._id}`}>
                        <div>
                  {" "}
                            <p className="text-xl text-primary">{elem.fullName}</p>
                            </div>
                        </Link>
                    ))}</div>

                    <div className="col-12">&nbsp;</div>
                </div>
            </div>
         </div>

      
    <div className="col-12 mt-2">
        <TabView>
        
                    <TabPanel header="Assignment" leftIcon="pi pi-building-columns mr-2">
                        <AssignmentPage/>
                    </TabPanel>
                    

                    <TabPanel header="Class Enrollment" leftIcon="pi pi-building-columns mr-2">
                        <ClassEnrollmentPage/>
                    </TabPanel>
                    

                    <TabPanel header="Live Session" leftIcon="pi pi-building-columns mr-2">
                        <LiveSessionPage/>
                    </TabPanel>
                    

                    <TabPanel header="Discussion Threads" leftIcon="pi pi-building-columns mr-2">
                        <DiscussionThreadsPage/>
                    </TabPanel>
                    

                    <TabPanel header="Review" leftIcon="pi pi-building-columns mr-2">
                        <ReviewPage/>
                    </TabPanel>
                    

                    <TabPanel header="Payment" leftIcon="pi pi-building-columns mr-2">
                        <PaymentPage/>
                    </TabPanel>
                    
        </TabView>
    </div>


      <CommentsSection
        recordId={urlParams.singleCoursesId}
        user={props.user}
        alert={props.alert}
        serviceName="courses"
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

export default connect(mapState, mapDispatch)(SingleCoursesPage);
