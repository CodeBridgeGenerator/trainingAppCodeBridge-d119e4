import React from "react";
import { render, screen } from "@testing-library/react";

import ClassEnrollmentPage from "../ClassEnrollmentPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders classEnrollment page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ClassEnrollmentPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("classEnrollment-datatable")).toBeInTheDocument();
    expect(screen.getByRole("classEnrollment-add-button")).toBeInTheDocument();
});
