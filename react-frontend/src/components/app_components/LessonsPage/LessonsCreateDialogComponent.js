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

const LessonsCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [moduleName, setModuleName] = useState([])

    useEffect(() => {
        let init  = {isDownloadable: false};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [moduleName], setError);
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
            moduleName: _entity?.moduleName?.map((e) => e.value),title: _entity?.title,contentType: _entity?.contentType,contentUrl: _entity?.contentUrl,durationSeconds: _entity?.durationSeconds,orderIndex: _entity?.orderIndex,passingScoreRequired: _entity?.passingScoreRequired,lessonsOrder: _entity?.lessonsOrder,isDownloadable: _entity?.isDownloadable || false,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("lessons").create(_data);
        const eagerResult = await client
            .service("lessons")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "moduleName",
                    service : "module",
                    select:["title"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Lessons updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Lessons" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount module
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

    const moduleNameOptions = moduleName.map((elem) => ({ name: elem, value: elem }));

    return (
        <Dialog header="Create Lessons" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="lessons-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="moduleName">Module Name:</label>
                <MultiSelect id="moduleName" value={_entity?.moduleName} options={moduleNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("moduleName", e.value)}   itemTemplate={moduleNameTemplate} panelFooterTemplate={moduleNamePanelFooterTemplate} selectedItemTemplate={moduleNameSelectedItemTemplate}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["moduleName"]) ? (
              <p className="m-0" key="error-moduleName">
                {error["moduleName"]}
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
                <label htmlFor="contentType">Content Type:</label>
                <InputText id="contentType" className="w-full mb-3 p-inputtext-sm" value={_entity?.contentType} onChange={(e) => setValByKey("contentType", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contentType"]) ? (
              <p className="m-0" key="error-contentType">
                {error["contentType"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="contentUrl">Content URL:</label>
                <InputText id="contentUrl" className="w-full mb-3 p-inputtext-sm" value={_entity?.contentUrl} onChange={(e) => setValByKey("contentUrl", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contentUrl"]) ? (
              <p className="m-0" key="error-contentUrl">
                {error["contentUrl"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="durationSeconds">Duration Seconds:</label>
                <InputNumber tooltip="Use only numbers" id="durationSeconds" className="w-full mb-3 p-inputtext-sm" value={_entity?.durationSeconds} onChange={(e) => setValByKey("durationSeconds", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["durationSeconds"]) ? (
              <p className="m-0" key="error-durationSeconds">
                {error["durationSeconds"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="orderIndex">Order Index:</label>
                <InputNumber tooltip="Use only numbers" id="orderIndex" className="w-full mb-3 p-inputtext-sm" value={_entity?.orderIndex} onChange={(e) => setValByKey("orderIndex", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["orderIndex"]) ? (
              <p className="m-0" key="error-orderIndex">
                {error["orderIndex"]}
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
                <label htmlFor="lessonsOrder">Lessons Order:</label>
                <InputNumber tooltip="Use only numbers" id="lessonsOrder" className="w-full mb-3 p-inputtext-sm" value={_entity?.lessonsOrder} onChange={(e) => setValByKey("lessonsOrder", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lessonsOrder"]) ? (
              <p className="m-0" key="error-lessonsOrder">
                {error["lessonsOrder"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isDownloadable">Is Downloadable:</label>
                <InputSwitch id="isDownloadable" className="ml-3" checked={_entity?.isDownloadable} onChange={ (e) => setValByKey("isDownloadable", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isDownloadable"]) ? (
              <p className="m-0" key="error-isDownloadable">
                {error["isDownloadable"]}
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

export default connect(mapState, mapDispatch)(LessonsCreateDialogComponent);
