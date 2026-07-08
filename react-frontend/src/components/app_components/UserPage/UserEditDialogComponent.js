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
import { InputSwitch } from 'primereact/inputswitch';
import { Calendar } from "primereact/calendar";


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

const UserEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [organizationName, setOrganizationName] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount organization
                    client
                        .service("organization")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleOrganizationId } })
                        .then((res) => {
                            setOrganizationName(res.data.map((e) => { return { name: e['name'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Organization", type: "error", message: error.message || "Failed get organization" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            fullName: _entity?.fullName,
email: _entity?.email,
role: _entity?.role,
isActive: _entity?.isActive,
accessToken: _entity?.accessToken,
refreshToken: _entity?.refreshToken,
tokenExpiredAt: _entity?.tokenExpiredAt,
createdAt: _entity?.createdAt,
lastSyncedAt: _entity?.lastSyncedAt,
        };

        setLoading(true);
        try {
            
        await client.service("user").patch(_entity._id, _data);
        const eagerResult = await client
            .service("user")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "organizationName",
                    service : "organization",
                    select:["name"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info user updated successfully" });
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

    const organizationNameOptions = organizationName.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit User" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="user-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="organizationName">Organization Name:</label>
                <MultiSelect id="organizationName" value={_entity?.organizationName?.map((i) =>i._id)} options={organizationNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("organizationName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["organizationName"]) && (
              <p className="m-0" key="error-organizationName">
                {error["organizationName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="fullName">Full Name:</label>
                <InputText id="fullName" className="w-full mb-3 p-inputtext-sm" value={_entity?.fullName} onChange={(e) => setValByKey("fullName", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["fullName"]) && (
              <p className="m-0" key="error-fullName">
                {error["fullName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="email">Email:</label>
                <InputText id="email" className="w-full mb-3 p-inputtext-sm" value={_entity?.email} onChange={(e) => setValByKey("email", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["email"]) && (
              <p className="m-0" key="error-email">
                {error["email"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="role">Role:</label>
                <InputText id="role" className="w-full mb-3 p-inputtext-sm" value={_entity?.role} onChange={(e) => setValByKey("role", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["role"]) && (
              <p className="m-0" key="error-role">
                {error["role"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field flex">
            <span className="align-items-center">
                <label htmlFor="isActive">Is Active:</label>
                <InputSwitch id="isActive" className="ml-3" checked={_entity?.isActive} onChange={ (e) => setValByKey("isActive", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["isActive"]) && (
              <p className="m-0" key="error-isActive">
                {error["isActive"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="accessToken">Access Token:</label>
                <InputText id="accessToken" className="w-full mb-3 p-inputtext-sm" value={_entity?.accessToken} onChange={(e) => setValByKey("accessToken", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["accessToken"]) && (
              <p className="m-0" key="error-accessToken">
                {error["accessToken"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="refreshToken">Refresh Token:</label>
                <InputText id="refreshToken" className="w-full mb-3 p-inputtext-sm" value={_entity?.refreshToken} onChange={(e) => setValByKey("refreshToken", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["refreshToken"]) && (
              <p className="m-0" key="error-refreshToken">
                {error["refreshToken"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="tokenExpiredAt">Token Expired At:</label>
                <Calendar id="tokenExpiredAt"  value={_entity?.tokenExpiredAt ? new Date(_entity?.tokenExpiredAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("tokenExpiredAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["tokenExpiredAt"]) && (
              <p className="m-0" key="error-tokenExpiredAt">
                {error["tokenExpiredAt"]}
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
                <label htmlFor="lastSyncedAt">Last Synced At:</label>
                <Calendar id="lastSyncedAt"  value={_entity?.lastSyncedAt ? new Date(_entity?.lastSyncedAt) : null} dateFormat="dd/mm/yy" onChange={ (e) => setValByKey("lastSyncedAt", new Date(e.value))} showIcon showButtonBar  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["lastSyncedAt"]) && (
              <p className="m-0" key="error-lastSyncedAt">
                {error["lastSyncedAt"]}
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

export default connect(mapState, mapDispatch)(UserEditDialogComponent);
