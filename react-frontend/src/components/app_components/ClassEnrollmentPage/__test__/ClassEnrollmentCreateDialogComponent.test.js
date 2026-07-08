import React from "react";
import { render, screen } from "@testing-library/react";

import ClassEnrollmentCreateDialogComponent from "../ClassEnrollmentCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders classEnrollment create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ClassEnrollmentCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("classEnrollment-create-dialog-component")).toBeInTheDocument();
});
