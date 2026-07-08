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
import { Calendar } from 'primereact/calendar';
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

const LiveSessionEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [courseName, setCourseName] = useState([])
const [trainerName, setTrainerName] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount courses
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

    const onSave = async () => {
        let _data = {
            title: _entity?.title,
scheduledAt: _entity?.scheduledAt,
startTime: _entity?.startTime,
endTime: _entity?.endTime,
durationMinutes: _entity?.durationMinutes,
meetingUrl: _entity?.meetingUrl,
qrToken: _entity?.qrToken,
qrExpiredAt: _entity?.qrExpiredAt,
status: _entity?.status,
        };

        setLoading(true);
        try {
            
        await client.service("liveSession").patch(_entity._id, _data);
        const eagerResult = await client
            .service("liveSession")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "courseName",
                    service : "courses",
                    select:["title"]},{
                    path : "trainerName",
                    service : "trainer",
                    select:["fullName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info liveSession updated successfully" });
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

    const courseNameOptions = courseName.map((elem) => ({ name: elem.name, value: elem.value }));
const trainerNameOptions = trainerName.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Live Session" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="liveSession-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="courseName">Course Name:</label>
                <MultiSelect id="courseName" value={_entity?.courseName?.map((i) =>i._id)} options={courseNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("courseName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["courseName"]) && (
              <p className="m-0" key="error-courseName">
                {error["courseName"]}
              </p>
            )}
          </small>
            </div>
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
                <label htmlFor="scheduledAt">Scheduled At:</label>
                <Calendar id="scheduledAt"  value={_entity?.scheduledAt ? new Date(_entity?.scheduledAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("scheduledAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["scheduledAt"]) && (
              <p className="m-0" key="error-scheduledAt">
                {error["scheduledAt"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="startTime">Start Time:</label>
                <Calendar id="startTime" value={_entity?.startTime ? new Date(_entity?.startTime) : null} onChange={ (e) => setValByKey("startTime", e.value)} showIcon timeOnly  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["startTime"]) && (
              <p className="m-0" key="error-startTime">
                {error["startTime"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="endTime">End Time:</label>
                <Calendar id="endTime" value={_entity?.endTime ? new Date(_entity?.endTime) : null} onChange={ (e) => setValByKey("endTime", e.value)} showIcon timeOnly  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["endTime"]) && (
              <p className="m-0" key="error-endTime">
                {error["endTime"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="durationMinutes">Duration Minutes:</label>
                <InputNumber tooltip="Use only numbers" id="durationMinutes" className="w-full mb-3 p-inputtext-sm" value={_entity?.durationMinutes} onChange={(e) => setValByKey("durationMinutes", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["durationMinutes"]) && (
              <p className="m-0" key="error-durationMinutes">
                {error["durationMinutes"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="meetingUrl">Meeting URL:</label>
                <InputText id="meetingUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.meetingUrl} onChange={(e) => setValByKey("meetingUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["meetingUrl"]) && (
              <p className="m-0" key="error-meetingUrl">
                {error["meetingUrl"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="qrToken">Qr Token:</label>
                <InputText id="qrToken" className="w-full mb-3 p-inputtext-sm" value={_entity?.qrToken} onChange={(e) => setValByKey("qrToken", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["qrToken"]) && (
              <p className="m-0" key="error-qrToken">
                {error["qrToken"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="qrExpiredAt">Qr Expired At:</label>
                <Calendar id="qrExpiredAt" value={_entity?.qrExpiredAt ? new Date(_entity?.qrExpiredAt) : null} onChange={ (e) => setValByKey("qrExpiredAt", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["qrExpiredAt"]) && (
              <p className="m-0" key="error-qrExpiredAt">
                {error["qrExpiredAt"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Status:</label>
                <InputText id="status" className="w-full mb-3 p-inputtext-sm" value={_entity?.status} onChange={(e) => setValByKey("status", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) && (
              <p className="m-0" key="error-status">
                {error["status"]}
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

export default connect(mapState, mapDispatch)(LiveSessionEditDialogComponent);
