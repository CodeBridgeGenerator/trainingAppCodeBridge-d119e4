import React from "react";
import { render, screen } from "@testing-library/react";

import TrainerPage from "../TrainerPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders trainer page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <TrainerPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("trainer-datatable")).toBeInTheDocument();
    expect(screen.getByRole("trainer-add-button")).toBeInTheDocument();
});
