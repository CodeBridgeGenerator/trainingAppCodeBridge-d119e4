import React from "react";
import { render, screen } from "@testing-library/react";

import TrainerProfileEditDialogComponent from "../TrainerProfileEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders trainerProfile edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <TrainerProfileEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("trainerProfile-edit-dialog-component")).toBeInTheDocument();
});
