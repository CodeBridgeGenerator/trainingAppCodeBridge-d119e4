import React from "react";
import { render, screen } from "@testing-library/react";

import PaymentMethodPage from "../PaymentMethodPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders paymentMethod page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <PaymentMethodPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("paymentMethod-datatable")).toBeInTheDocument();
    expect(screen.getByRole("paymentMethod-add-button")).toBeInTheDocument();
});
