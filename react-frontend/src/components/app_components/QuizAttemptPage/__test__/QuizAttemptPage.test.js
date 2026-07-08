import React from "react";
import { render, screen } from "@testing-library/react";

import QuizAttemptPage from "../QuizAttemptPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders quizAttempt page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <QuizAttemptPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("quizAttempt-datatable")).toBeInTheDocument();
    expect(screen.getByRole("quizAttempt-add-button")).toBeInTheDocument();
});
