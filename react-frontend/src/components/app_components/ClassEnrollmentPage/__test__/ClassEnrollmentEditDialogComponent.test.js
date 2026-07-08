import React from "react";
import { render, screen } from "@testing-library/react";

import ClassEnrollmentEditDialogComponent from "../ClassEnrollmentEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders classEnrollment edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ClassEnrollmentEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("classEnrollment-edit-dialog-component")).toBeInTheDocument();
});
