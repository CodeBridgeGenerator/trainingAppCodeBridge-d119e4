import React from "react";
import { render, screen } from "@testing-library/react";

import PaymentMethodEditDialogComponent from "../PaymentMethodEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders paymentMethod edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PaymentMethodEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("paymentMethod-edit-dialog-component")).toBeInTheDocument();
});
