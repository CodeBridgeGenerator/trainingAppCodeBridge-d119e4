import React from "react";
import { render, screen } from "@testing-library/react";

import AssignmentSubmissionEditDialogComponent from "../AssignmentSubmissionEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders assignmentSubmission edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AssignmentSubmissionEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("assignmentSubmission-edit-dialog-component")).toBeInTheDocument();
});
