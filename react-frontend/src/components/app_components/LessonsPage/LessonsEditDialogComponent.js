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

const LessonsEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [moduleName, setModuleName] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount module
                    client
                        .service("module")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleModuleId } })
                        .then((res) => {
                            setModuleName(res.data.map((e) => { return { name: e['title'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Module", type: "error", message: error.message || "Failed get module" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            title: _entity?.title,
contentType: _entity?.contentType,
contentUrl: _entity?.contentUrl,
durationSeconds: _entity?.durationSeconds,
orderIndex: _entity?.orderIndex,
passingScoreRequired: _entity?.passingScoreRequired,
lessonsOrder: _entity?.lessonsOrder,
isDownloadable: _entity?.isDownloadable,
        };

        setLoading(true);
        try {
            
        await client.service("lessons").patch(_entity._id, _data);
        const eagerResult = await client
            .service("lessons")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "moduleName",
                    service : "module",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info lessons updated successfully" });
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

    const moduleNameOptions = moduleName.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Lessons" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="lessons-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="moduleName">Module Name:</label>
                <MultiSelect id="moduleName" value={_entity?.moduleName?.map((i) =>i._id)} options={moduleNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("moduleName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["moduleName"]) && (
              <p className="m-0" key="error-moduleName">
                {error["moduleName"]}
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
                <label htmlFor="contentType">Content Type:</label>
                <InputText id="contentType" className="w-full mb-3 p-inputtext-sm" value={_entity?.contentType} onChange={(e) => setValByKey("contentType", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contentType"]) && (
              <p className="m-0" key="error-contentType">
                {error["contentType"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="contentUrl">Content URL:</label>
                <InputText id="contentUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.contentUrl} onChange={(e) => setValByKey("contentUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contentUrl"]) && (
              <p className="m-0" key="error-contentUrl">
                {error["contentUrl"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="durationSeconds">Duration Seconds:</label>
                <InputNumber tooltip="Use only numbers" id="durationSeconds" className="w-full mb-3 p-inputtext-sm" value={_entity?.durationSeconds} onChange={(e) => setValByKey("durationSeconds", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["durationSeconds"]) && (
              <p className="m-0" key="error-durationSeconds">
                {error["durationSeconds"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="orderIndex">Order Index:</label>
                <InputNumber tooltip="Use only numbers" id="orderIndex" className="w-full mb-3 p-inputtext-sm" value={_entity?.orderIndex} onChange={(e) => setValByKey("orderIndex", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["orderIndex"]) && (
              <p className="m-0" key="error-orderIndex">
                {error["orderIndex"]}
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
                <label htmlFor="lessonsOrder">Lessons Order:</label>
                <InputNumber tooltip="Use only numbers" id="lessonsOrder" className="w-full mb-3 p-inputtext-sm" value={_entity?.lessonsOrder} onChange={(e) => setValByKey("lessonsOrder", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lessonsOrder"]) && (
              <p className="m-0" key="error-lessonsOrder">
                {error["lessonsOrder"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isDownloadable">Is Downloadable:</label>
                <InputSwitch id="isDownloadable" className="ml-3" checked={_entity?.isDownloadable} onChange={ (e) => setValByKey("isDownloadable", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isDownloadable"]) && (
              <p className="m-0" key="error-isDownloadable">
                {error["isDownloadable"]}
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

export default connect(mapState, mapDispatch)(LessonsEditDialogComponent);
