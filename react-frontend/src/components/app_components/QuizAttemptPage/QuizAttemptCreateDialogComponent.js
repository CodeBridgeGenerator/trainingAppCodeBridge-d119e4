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
import { Checkbox } from "primereact/checkbox";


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

const QuizAttemptCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [trainerName, setTrainerName] = useState([])
const [quizName, setQuizName] = useState([])

    useEffect(() => {
        let init  = {isPassing: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [trainerName,quizName], setError);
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
            trainerName: _entity?.trainerName?.map((e) => e.value),quizName: _entity?.quizName?.map((e) => e.value),startedAt: _entity?.startedAt,scoreAchieved: _entity?.scoreAchieved,isPassing: _entity?.isPassing || false,timeTakenMins: _entity?.timeTakenMins,answer: _entity?.answer,submittedAt: _entity?.submittedAt,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("quizAttempt").create(_data);
        const eagerResult = await client
            .service("quizAttempt")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "trainerName",
                    service : "trainer",
                    select:["fullName"]},{
                    path : "quizName",
                    service : "quiz",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Quiz Attempt updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Quiz Attempt" });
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
                    // on mount quiz
                    client
                        .service("quiz")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleQuizId } })
                        .then((res) => {
                            setQuizName(res.data.map((e) => { return { name: e['title'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Quiz", type: "error", message: error.message || "Failed get quiz" });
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
const quizNameOptions = quizName.map((elem) => ({ name: elem, value: elem }));

    return (
        <Dialog header="Create Quiz Attempt" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="quizAttempt-create-dialog-component">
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
                <label htmlFor="quizName"> Quiz Name:</label>
                <MultiSelect id="quizName" value={_entity?.quizName} options={quizNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("quizName", e.value)}   itemTemplate={quizNameTemplate} panelFooterTemplate={quizNamePanelFooterTemplate} selectedItemTemplate={quizNameSelectedItemTemplate}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["quizName"]) ? (
              <p className="m-0" key="error-quizName">
                {error["quizName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="startedAt">Started At:</label>
                <Calendar id="startedAt"  value={_entity?.startedAt ? new Date(_entity?.startedAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("startedAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["startedAt"]) ? (
              <p className="m-0" key="error-startedAt">
                {error["startedAt"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="scoreAchieved">Score Achieved:</label>
                <InputNumber tooltip="Use only numbers" id="scoreAchieved" className="w-full mb-3 p-inputtext-sm" value={_entity?.scoreAchieved} onChange={(e) => setValByKey("scoreAchieved", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["scoreAchieved"]) ? (
              <p className="m-0" key="error-scoreAchieved">
                {error["scoreAchieved"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isPassing">Is Passing:</label>
                <Checkbox id="isPassing" className="ml-3" checked={_entity?.isPassing} onChange={ (e) => setValByKey("isPassing", e.checked)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isPassing"]) ? (
              <p className="m-0" key="error-isPassing">
                {error["isPassing"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="timeTakenMins">Time Taken Mins:</label>
                <InputNumber tooltip="Use only numbers" id="timeTakenMins" className="w-full mb-3 p-inputtext-sm" value={_entity?.timeTakenMins} onChange={(e) => setValByKey("timeTakenMins", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["timeTakenMins"]) ? (
              <p className="m-0" key="error-timeTakenMins">
                {error["timeTakenMins"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="answer">Answer:</label>
                <InputText id="answer" className="w-full mb-3 p-inputtext-sm" value={_entity?.answer} onChange={(e) => setValByKey("answer", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["answer"]) ? (
              <p className="m-0" key="error-answer">
                {error["answer"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="submittedAt">Submitted At:</label>
                <Calendar id="submittedAt" value={_entity?.submittedAt ? new Date(_entity?.submittedAt) : null} onChange={ (e) => setValByKey("submittedAt", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["submittedAt"]) ? (
              <p className="m-0" key="error-submittedAt">
                {error["submittedAt"]}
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

export default connect(mapState, mapDispatch)(QuizAttemptCreateDialogComponent);
