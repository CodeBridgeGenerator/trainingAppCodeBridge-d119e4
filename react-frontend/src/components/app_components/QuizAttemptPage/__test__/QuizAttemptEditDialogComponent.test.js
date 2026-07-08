import React from "react";
import { render, screen } from "@testing-library/react";

import QuizAttemptEditDialogComponent from "../QuizAttemptEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders quizAttempt edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <QuizAttemptEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("quizAttempt-edit-dialog-component")).toBeInTheDocument();
});
