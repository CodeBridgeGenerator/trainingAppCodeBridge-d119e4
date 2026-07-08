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
import { Calendar } from 'primereact/calendar';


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

const PaymentMethodEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [orderName, setOrderName] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount student
                    client
                        .service("student")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleStudentId } })
                        .then((res) => {
                            setOrderName(res.data.map((e) => { return { name: e['fullName'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Student", type: "error", message: error.message || "Failed get student" });
                        });
                }, []);

    const onSave = async () => {
        let _data = {
            gateaway: _entity?.gateaway,
gateawayTransactionNumber: _entity?.gateawayTransactionNumber,
amount: _entity?.amount,
status: _entity?.status,
paymentDate: _entity?.paymentDate,
        };

        setLoading(true);
        try {
            
        await client.service("paymentMethod").patch(_entity._id, _data);
        const eagerResult = await client
            .service("paymentMethod")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "orderName",
                    service : "student",
                    select:["fullName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info paymentMethod updated successfully" });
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

    const orderNameOptions = orderName.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Edit Payment Method" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="paymentMethod-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="orderName">Order Name:</label>
                <MultiSelect id="orderName" value={_entity?.orderName?.map((i) =>i._id)} options={orderNameOptions} optionLabel="name" optionValue="value" onChange={(e) => setValByKey("orderName", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["orderName"]) && (
              <p className="m-0" key="error-orderName">
                {error["orderName"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gateaway">Gateaway:</label>
                <InputText id="gateaway" className="w-full mb-3 p-inputtext-sm" value={_entity?.gateaway} onChange={(e) => setValByKey("gateaway", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gateaway"]) && (
              <p className="m-0" key="error-gateaway">
                {error["gateaway"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gateawayTransactionNumber">Gateaway Transaction Number:</label>
                <InputText id="gateawayTransactionNumber" className="w-full mb-3 p-inputtext-sm" value={_entity?.gateawayTransactionNumber} onChange={(e) => setValByKey("gateawayTransactionNumber", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gateawayTransactionNumber"]) && (
              <p className="m-0" key="error-gateawayTransactionNumber">
                {error["gateawayTransactionNumber"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="amount">Amount:</label>
                <InputNumber tooltip="Use only numbers" id="amount" className="w-full mb-3 p-inputtext-sm" value={_entity?.amount} onChange={(e) => setValByKey("amount", e.value)}  useGrouping={false}/>
            </span>
            <small className="p-error">
            {!_.isEmpty(error["amount"]) && (
              <p className="m-0" key="error-amount">
                {error["amount"]}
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
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="paymentDate">Payment Date:</label>
                <Calendar id="paymentDate" value={_entity?.paymentDate ? new Date(_entity?.paymentDate) : null} onChange={ (e) => setValByKey("paymentDate", e.value)} showTime hourFormat="12"  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["paymentDate"]) && (
              <p className="m-0" key="error-paymentDate">
                {error["paymentDate"]}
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

export default connect(mapState, mapDispatch)(PaymentMethodEditDialogComponent);
