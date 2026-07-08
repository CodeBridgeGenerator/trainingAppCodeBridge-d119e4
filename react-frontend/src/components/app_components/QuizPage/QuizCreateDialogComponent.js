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
import { InputNumber } from "primereact/inputnumber";
import { InputSwitch } from "primereact/inputswitch";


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

const QuizCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [lessonName, setLessonName] = useState([])

    useEffect(() => {
        let init  = {adaptiveDifficulty: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [lessonName], setError);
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
            lessonName: _entity?.lessonName?.map((e) => e.value),title: _entity?.title,questionText: _entity?.questionText,correctAnswerOption: _entity?.correctAnswerOption,passingScoreRequired: _entity?.passingScoreRequired,timeLimitMinutes: _entity?.timeLimitMinutes,adaptiveDifficulty: _entity?.adaptiveDifficulty || false,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("quiz").create(_data);
        const eagerResult = await client
            .service("quiz")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "lessonName",
                    service : "lessons",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Quiz updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Quiz" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount lessons
                    client
                        .service("lessons")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleLessonsId } })
                        .then((res) => {
                            setLessonName(res.data.map((e) => { return { name: e['title'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Lessons", type: "error", message: error.message || "Failed get lessons" });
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

    const lessonNameOptions = lessonName.map((elem) => ({ name: elem, value: elem }));

    return (
        <Dialog header="Create Quiz" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="quiz-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="lessonName">Lesson Name:</label>
                <MultiSelect id="lessonName" value={_entity?.lessonName} options={lessonNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("lessonName", e.value)}   itemTemplate={lessonNameTemplate} panelFooterTemplate={lessonNamePanelFooterTemplate} selectedItemTemplate={lessonNameSelectedItemTemplate}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lessonName"]) ? (
              <p className="m-0" key="error-lessonName">
                {error["lessonName"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="title">Title:</label>
                <InputText id="title" className="w-full mb-3 p-inputtext-sm" value={_entity?.title} onChange={(e) => setValByKey("title", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["title"]) ? (
              <p className="m-0" key="error-title">
                {error["title"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="questionText">Question Text:</label>
                <InputText id="questionText" className="w-full mb-3 p-inputtext-sm" value={_entity?.questionText} onChange={(e) => setValByKey("questionText", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["questionText"]) ? (
              <p className="m-0" key="error-questionText">
                {error["questionText"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="correctAnswerOption">Correct Answer Option:</label>
                <InputText id="correctAnswerOption" className="w-full mb-3 p-inputtext-sm" value={_entity?.correctAnswerOption} onChange={(e) => setValByKey("correctAnswerOption", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["correctAnswerOption"]) ? (
              <p className="m-0" key="error-correctAnswerOption">
                {error["correctAnswerOption"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="passingScoreRequired">Passing Score Required:</label>
                <InputNumber tooltip="Use only numbers" id="passingScoreRequired" className="w-full mb-3 p-inputtext-sm" value={_entity?.passingScoreRequired} onChange={(e) => setValByKey("passingScoreRequired", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["passingScoreRequired"]) ? (
              <p className="m-0" key="error-passingScoreRequired">
                {error["passingScoreRequired"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="timeLimitMinutes">Time Limit Minutes:</label>
                <InputNumber tooltip="Use only numbers" id="timeLimitMinutes" className="w-full mb-3 p-inputtext-sm" value={_entity?.timeLimitMinutes} onChange={(e) => setValByKey("timeLimitMinutes", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["timeLimitMinutes"]) ? (
              <p className="m-0" key="error-timeLimitMinutes">
                {error["timeLimitMinutes"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="adaptiveDifficulty">Adaptive Difficulty:</label>
                <InputSwitch id="adaptiveDifficulty" className="ml-3" checked={_entity?.adaptiveDifficulty} onChange={ (e) => setValByKey("adaptiveDifficulty", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["adaptiveDifficulty"]) ? (
              <p className="m-0" key="error-adaptiveDifficulty">
                {error["adaptiveDifficulty"]}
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

export default connect(mapState, mapDispatch)(QuizCreateDialogComponent);
