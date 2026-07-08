import React from "react";
import { render, screen } from "@testing-library/react";

import LiveSessionPage from "../LiveSessionPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders liveSession page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <LiveSessionPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("liveSession-datatable")).toBeInTheDocument();
    expect(screen.getByRole("liveSession-add-button")).toBeInTheDocument();
});
