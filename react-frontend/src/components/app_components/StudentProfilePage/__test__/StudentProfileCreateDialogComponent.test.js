import React from "react";
import { render, screen } from "@testing-library/react";

import StudentProfileCreateDialogComponent from "../StudentProfileCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders studentProfile create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <StudentProfileCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("studentProfile-create-dialog-component")).toBeInTheDocument();
});
