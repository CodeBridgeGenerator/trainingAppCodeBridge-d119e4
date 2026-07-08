import React from "react";
import { render, screen } from "@testing-library/react";

import AssignmentSubmissionPage from "../AssignmentSubmissionPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders assignmentSubmission page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AssignmentSubmissionPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("assignmentSubmission-datatable")).toBeInTheDocument();
    expect(screen.getByRole("assignmentSubmission-add-button")).toBeInTheDocument();
});
