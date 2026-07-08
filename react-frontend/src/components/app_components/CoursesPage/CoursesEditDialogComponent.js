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
import { Dropdown } from 'primereact/dropdown';
import { Calendar } from "primereact/calendar";
import { Calendar } from 'primereact/calendar';
const statusOptions = [
    {
        "name": "Available",
        "value": "Available"
    },
    {
        "name": "NotAvailable",
        "value": "NotAvailable"
    }
];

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

const CoursesEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [trainerName, setTrainerName] = useState([])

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

    const onSave = async () => {
        let _data = {
            title: _entity?.title,
description: _entity?.description,
category: _entity?.category,
level: _entity?.level,
thumnailUrl: _entity?.thumnailUrl,
status: _entity?.status,
createdAt: _entity?.createdAt,
updatedAt: _entity?.updatedAt,
timeSlot: _entity?.timeSlot,
        };

        setLoading(true);
        try {
            
        await client.service("courses").patch(_entity._id, _data);
        const eagerResult = await client
            .service("courses")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "trainerName",
                    service : "trainer",
                    select:["fullName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info courses updated successfully" });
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

    return (
        <Dialog header="Edit Courses" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="courses-edit-dialog-component">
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
                <label htmlFor="description">Description:</label>
                <InputText id="description" className="w-full mb-3 p-inputtext-sm" value={_entity?.description} onChange={(e) => setValByKey("description", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["description"]) && (
              <p className="m-0" key="error-description">
                {error["description"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="category">Category:</label>
                <InputText id="category" className="w-full mb-3 p-inputtext-sm" value={_entity?.category} onChange={(e) => setValByKey("category", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["category"]) && (
              <p className="m-0" key="error-category">
                {error["category"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="level">Level:</label>
                <InputText id="level" className="w-full mb-3 p-inputtext-sm" value={_entity?.level} onChange={(e) => setValByKey("level", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["level"]) && (
              <p className="m-0" key="error-level">
                {error["level"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="thumnailUrl">Thumnail Url:</label>
                <InputText id="thumnailUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.thumnailUrl} onChange={(e) => setValByKey("thumnailUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["thumnailUrl"]) && (
              <p className="m-0" key="error-thumnailUrl">
                {error["thumnailUrl"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="status">Status:</label>
                <Dropdown id="status" value={_entity?.status} options={statusOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("status", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["status"]) && (
              <p className="m-0" key="error-status">
                {error["status"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="createdAt">Created At:</label>
                <Calendar id="createdAt"  value={_entity?.createdAt ? new Date(_entity?.createdAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("createdAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["createdAt"]) && (
              <p className="m-0" key="error-createdAt">
                {error["createdAt"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="updatedAt">Updated At:</label>
                <Calendar id="updatedAt" value={_entity?.updatedAt ? new Date(_entity?.updatedAt) : null} onChange={ (e) => setValByKey("updatedAt", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["updatedAt"]) && (
              <p className="m-0" key="error-updatedAt">
                {error["updatedAt"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="timeSlot">Time Slot:</label>
                <InputText id="timeSlot" className="w-full mb-3 p-inputtext-sm" value={_entity?.timeSlot} onChange={(e) => setValByKey("timeSlot", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["timeSlot"]) && (
              <p className="m-0" key="error-timeSlot">
                {error["timeSlot"]}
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

export default connect(mapState, mapDispatch)(CoursesEditDialogComponent);
