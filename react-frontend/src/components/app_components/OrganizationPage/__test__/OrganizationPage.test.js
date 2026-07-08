import React from "react";
import { render, screen } from "@testing-library/react";

import OrganizationPage from "../OrganizationPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders organization page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <OrganizationPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("organization-datatable")).toBeInTheDocument();
    expect(screen.getByRole("organization-add-button")).toBeInTheDocument();
});
