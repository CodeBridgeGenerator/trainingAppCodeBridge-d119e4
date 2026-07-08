import React from "react";
import { render, screen } from "@testing-library/react";

import QuizAttemptCreateDialogComponent from "../QuizAttemptCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders quizAttempt create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <QuizAttemptCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("quizAttempt-create-dialog-component")).toBeInTheDocument();
});
