import React from "react";
import { render, screen } from "@testing-library/react";

import DiscussionThreadsPage from "../DiscussionThreadsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders discussionThreads page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <DiscussionThreadsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("discussionThreads-datatable")).toBeInTheDocument();
    expect(screen.getByRole("discussionThreads-add-button")).toBeInTheDocument();
});
