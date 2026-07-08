/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { MultiSelect } from 'primereact/multiselect';
import { Calendar } from "primereact/calendar";
import UploadFilesToS3 from "../../../services/UploadFilesToS3";
import { InputNumber } from 'primereact/inputnumber';


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
        if (Object.hasOwnProperty.call(errorObj.errors, key)) {
            const element = errorObj.errors[key];
            if (element?.message) {
                errMsg.push(element.message);
            }
        }
    }
    return errMsg.length ? errMsg : errorObj.message ? errorObj.message : null;
};

const AssignmentSubmissionEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [trainerName, setTrainerName] = useState([])
const [assignmentTitle, setAssignmentTitle] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount trainer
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
                    //on mount assignment
                    client
                        .service("assignment")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleAssignmentId } })
                        .then((res) => {
                            setAssignmentTitle(res.data.map((e) => { return { name: e['assignmentTitle'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Assignment", type: "error", message: error.message || "Failed get assignment" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            submissionDate: _entity?.submissionDate,
fileAssignmentUpload: _entity?.fileAssignmentUpload,
gradeGiven: _entity?.gradeGiven,
trainerFeedback: _entity?.trainerFeedback,
plagiarismScore: _entity?.plagiarismScore,
        };

        setLoading(true);
        try {
            
        await client.service("assignmentSubmission").patch(_entity._id, _data);
        const eagerResult = await client
            .service("assignmentSubmission")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "trainerName",
                    service : "trainer",
                    select:["fullName"]},{
                    path : "assignmentTitle",
                    service : "assignment",
                    select:["assignmentTitle"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info assignmentSubmission updated successfully" });
        props.onEditResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to update info");
            props.alert({ type: "error", title: "Edit info", message: "Failed to update info" });
        }
        setLoading(false);
    };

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

    const trainerNameOptions = trainerName.map((elem) => ({ name: elem.name, value: elem.value }));
const assignmentTitleOptions = assignmentTitle.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Assignment Submission" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="assignmentSubmission-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="trainerName">Trainer Name:</label>
                <MultiSelect id="trainerName" value={_entity?.trainerName?.map((i) =>i._id)} options={trainerNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("trainerName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["trainerName"]) && (
              <p className="m-0" key="error-trainerName">
                {error["trainerName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="assignmentTitle">Assignment Title:</label>
                <MultiSelect id="assignmentTitle" value={_entity?.assignmentTitle?.map((i) =>i._id)} options={assignmentTitleOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("assignmentTitle", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["assignmentTitle"]) && (
              <p className="m-0" key="error-assignmentTitle">
                {error["assignmentTitle"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="submissionDate">Submission Date:</label>
                <Calendar id="submissionDate"  value={_entity?.submissionDate ? new Date(_entity?.submissionDate) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("submissionDate", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["submissionDate"]) && (
              <p className="m-0" key="error-submissionDate">
                {error["submissionDate"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 field">
                <span className="align-items-center">
                    <label htmlFor="fileAssignmentUpload">File Assignment Upload:</label>
                    <UploadFilesToS3 type={'edit'} setValByKey={setValByKey} onSave={onSave} id={urlParams.singleAssignmentSubmissionId} serviceName="assignmentSubmission" />
                </span>
                <small className="p-error">
                {!_.isEmpty(error["fileAssignmentUpload"]) && (
                  <p className="m-0" key="error-fileAssignmentUpload">
                    {error["fileAssignmentUpload"]}
                  </p>
                )}
              </small>
                </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gradeGiven">Grade Given:</label>
                <InputNumber tooltip="Use only numbers" id="gradeGiven" className="w-full mb-3 p-inputtext-sm" value={_entity?.gradeGiven} onChange={(e) => setValByKey("gradeGiven", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gradeGiven"]) && (
              <p className="m-0" key="error-gradeGiven">
                {error["gradeGiven"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="trainerFeedback">Trainer Feedback:</label>
                <InputText id="trainerFeedback" className="w-full mb-3 p-inputtext-sm" value={_entity?.trainerFeedback} onChange={(e) => setValByKey("trainerFeedback", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["trainerFeedback"]) && (
              <p className="m-0" key="error-trainerFeedback">
                {error["trainerFeedback"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="plagiarismScore">Plagiarism Score:</label>
                <InputNumber tooltip="Use only numbers" id="plagiarismScore" value={_entity?.plagiarismScore} min={0} max={100} onChange={ (e) => setValByKey("plagiarismScore", e.value)}  useGrouping={false} />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["plagiarismScore"]) && (
              <p className="m-0" key="error-plagiarismScore">
                {error["plagiarismScore"]}
              </p>
            )}
          </small>
            </div>
                <div className="col-12">&nbsp;</div>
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

export default connect(mapState, mapDispatch)(AssignmentSubmissionEditDialogComponent);
