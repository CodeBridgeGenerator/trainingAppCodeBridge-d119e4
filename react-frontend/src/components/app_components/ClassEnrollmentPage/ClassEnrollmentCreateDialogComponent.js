import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { MultiSelect } from "primereact/multiselect";
import { Calendar } from "primereact/calendar";
import { InputNumber } from "primereact/inputnumber";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const ClassEnrollmentCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [trainerName, setTrainerName] = useState([])
const [courseName, setCourseName] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [trainerName,courseName], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            trainerName: _entity?.trainerName?.map((e) => e.value),courseName: _entity?.courseName?.map((e) => e.value),enrollmentDate: _entity?.enrollmentDate,progress: _entity?.progress,courseStatus: _entity?.courseStatus,finalGrade: _entity?.finalGrade,completedAt: _entity?.completedAt,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("classEnrollment").create(_data);
        const eagerResult = await client
            .service("classEnrollment")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "trainerName",
                    service : "trainer",
                    select:["fullName"]},{
                    path : "courseName",
                    service : "courses",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Class Enrollment updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Class Enrollment" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount trainer
                    client
                        .service("trainer")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleTrainerId } })
                        .then((res) => {
                            setTrainerName(res.data.map((e) => { return { name: e['fullName'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Trainer", type: "error", message: error.message || "Failed get trainer" });
                        });
                }, []);

useEffect(() => {
                    // on mount courses
                    client
                        .service("courses")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleCoursesId } })
                        .then((res) => {
                            setCourseName(res.data.map((e) => { return { name: e['title'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Courses", type: "error", message: error.message || "Failed get courses" });
                        });
                }, []);

    
    
    

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const trainerNameOptions = trainerName.map((elem) => ({ name: elem, value: elem }));
const courseNameOptions = courseName.map((elem) => ({ name: elem, value: elem }));

    return (
        <Dialog header="Create Class Enrollment" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="classEnrollment-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="trainerName">Trainer Name:</label>
                <MultiSelect id="trainerName" value={_entity?.trainerName} options={trainerNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("trainerName", e.value)}   itemTemplate={trainerNameTemplate} panelFooterTemplate={trainerNamePanelFooterTemplate} selectedItemTemplate={trainerNameSelectedItemTemplate}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["trainerName"]) ? (
              <p className="m-0" key="error-trainerName">
                {error["trainerName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="courseName">Course Name:</label>
                <MultiSelect id="courseName" value={_entity?.courseName} options={courseNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("courseName", e.value)}   itemTemplate={courseNameTemplate} panelFooterTemplate={courseNamePanelFooterTemplate} selectedItemTemplate={courseNameSelectedItemTemplate}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["courseName"]) ? (
              <p className="m-0" key="error-courseName">
                {error["courseName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="enrollmentDate">Enrollment Date:</label>
                <Calendar id="enrollmentDate"  value={_entity?.enrollmentDate ? new Date(_entity?.enrollmentDate) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("enrollmentDate", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["enrollmentDate"]) ? (
              <p className="m-0" key="error-enrollmentDate">
                {error["enrollmentDate"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="progress">Progress:</label>
                <InputNumber tooltip="Use only numbers" id="progress" className="w-full mb-3" value={_entity?.progress} onValueChange={(e) => setValByKey("progress", e.value)} prefix="%" mode="decimal" minFractionDigits={2}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["progress"]) ? (
              <p className="m-0" key="error-progress">
                {error["progress"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="courseStatus">Course Status:</label>
                <InputText id="courseStatus" className="w-full mb-3 p-inputtext-sm" value={_entity?.courseStatus} onChange={(e) => setValByKey("courseStatus", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["courseStatus"]) ? (
              <p className="m-0" key="error-courseStatus">
                {error["courseStatus"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="finalGrade">Final Grade:</label>
                <InputNumber tooltip="Use only numbers" id="finalGrade" className="w-full mb-3 p-inputtext-sm" value={_entity?.finalGrade} onChange={(e) => setValByKey("finalGrade", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["finalGrade"]) ? (
              <p className="m-0" key="error-finalGrade">
                {error["finalGrade"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="completedAt">Completed At:</label>
                <Calendar id="completedAt"  value={_entity?.completedAt ? new Date(_entity?.completedAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("completedAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["completedAt"]) ? (
              <p className="m-0" key="error-completedAt">
                {error["completedAt"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(ClassEnrollmentCreateDialogComponent);
