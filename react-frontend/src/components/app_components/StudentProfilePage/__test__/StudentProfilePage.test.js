import React from "react";
import { render, screen } from "@testing-library/react";

import StudentProfilePage from "../StudentProfilePage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders studentProfile page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StudentProfilePage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("studentProfile-datatable")).toBeInTheDocument();
    expect(screen.getByRole("studentProfile-add-button")).toBeInTheDocument();
});
