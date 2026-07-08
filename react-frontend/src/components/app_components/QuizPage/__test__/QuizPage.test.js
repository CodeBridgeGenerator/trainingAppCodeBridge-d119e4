import React from "react";
import { render, screen } from "@testing-library/react";

import QuizPage from "../QuizPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders quiz page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <QuizPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("quiz-datatable")).toBeInTheDocument();
    expect(screen.getByRole("quiz-add-button")).toBeInTheDocument();
});
