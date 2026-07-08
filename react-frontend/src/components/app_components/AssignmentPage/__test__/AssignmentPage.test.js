import React from "react";
import { render, screen } from "@testing-library/react";

import AssignmentPage from "../AssignmentPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders assignment page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AssignmentPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("assignment-datatable")).toBeInTheDocument();
    expect(screen.getByRole("assignment-add-button")).toBeInTheDocument();
});
