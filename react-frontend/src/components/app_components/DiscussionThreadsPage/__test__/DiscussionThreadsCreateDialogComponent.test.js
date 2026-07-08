import React from "react";
import { render, screen } from "@testing-library/react";

import DiscussionThreadsCreateDialogComponent from "../DiscussionThreadsCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders discussionThreads create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <DiscussionThreadsCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("discussionThreads-create-dialog-component")).toBeInTheDocument();
});
