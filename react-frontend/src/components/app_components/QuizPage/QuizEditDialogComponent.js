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
import { InputNumber } from 'primereact/inputnumber';
import { InputSwitch } from 'primereact/inputswitch';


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

const QuizEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [lessonName, setLessonName] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount lessons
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

    const onSave = async () => {
        let _data = {
            title: _entity?.title,
questionText: _entity?.questionText,
correctAnswerOption: _entity?.correctAnswerOption,
passingScoreRequired: _entity?.passingScoreRequired,
timeLimitMinutes: _entity?.timeLimitMinutes,
adaptiveDifficulty: _entity?.adaptiveDifficulty,
        };

        setLoading(true);
        try {
            
        await client.service("quiz").patch(_entity._id, _data);
        const eagerResult = await client
            .service("quiz")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "lessonName",
                    service : "lessons",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info quiz updated successfully" });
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

    const lessonNameOptions = lessonName.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Quiz" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="quiz-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="lessonName">Lesson Name:</label>
                <MultiSelect id="lessonName" value={_entity?.lessonName?.map((i) =>i._id)} options={lessonNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("lessonName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lessonName"]) && (
              <p className="m-0" key="error-lessonName">
                {error["lessonName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="title">Title:</label>
                <InputText id="title" className="w-full mb-3 p-inputtext-sm" value={_entity?.title} onChange={(e) => setValByKey("title", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["title"]) && (
              <p className="m-0" key="error-title">
                {error["title"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="questionText">Question Text:</label>
                <InputText id="questionText" className="w-full mb-3 p-inputtext-sm" value={_entity?.questionText} onChange={(e) => setValByKey("questionText", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["questionText"]) && (
              <p className="m-0" key="error-questionText">
                {error["questionText"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="correctAnswerOption">Correct Answer Option:</label>
                <InputText id="correctAnswerOption" className="w-full mb-3 p-inputtext-sm" value={_entity?.correctAnswerOption} onChange={(e) => setValByKey("correctAnswerOption", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["correctAnswerOption"]) && (
              <p className="m-0" key="error-correctAnswerOption">
                {error["correctAnswerOption"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="passingScoreRequired">Passing Score Required:</label>
                <InputNumber tooltip="Use only numbers" id="passingScoreRequired" className="w-full mb-3 p-inputtext-sm" value={_entity?.passingScoreRequired} onChange={(e) => setValByKey("passingScoreRequired", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["passingScoreRequired"]) && (
              <p className="m-0" key="error-passingScoreRequired">
                {error["passingScoreRequired"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="timeLimitMinutes">Time Limit Minutes:</label>
                <InputNumber tooltip="Use only numbers" id="timeLimitMinutes" className="w-full mb-3 p-inputtext-sm" value={_entity?.timeLimitMinutes} onChange={(e) => setValByKey("timeLimitMinutes", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["timeLimitMinutes"]) && (
              <p className="m-0" key="error-timeLimitMinutes">
                {error["timeLimitMinutes"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="adaptiveDifficulty">Adaptive Difficulty:</label>
                <InputSwitch id="adaptiveDifficulty" className="ml-3" checked={_entity?.adaptiveDifficulty} onChange={ (e) => setValByKey("adaptiveDifficulty", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["adaptiveDifficulty"]) && (
              <p className="m-0" key="error-adaptiveDifficulty">
                {error["adaptiveDifficulty"]}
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

export default connect(mapState, mapDispatch)(QuizEditDialogComponent);
