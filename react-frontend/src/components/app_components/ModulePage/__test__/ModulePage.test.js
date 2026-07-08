import React from "react";
import { render, screen } from "@testing-library/react";

import ModulePage from "../ModulePage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders module page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ModulePage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("module-datatable")).toBeInTheDocument();
    expect(screen.getByRole("module-add-button")).toBeInTheDocument();
});
