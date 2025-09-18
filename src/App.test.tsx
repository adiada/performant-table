import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () =>
        Promise.resolve([
          {
            id: "gmy3rg",
            name: "Killer Bee",
            location: "Konoha",
            health: "Healthy",
            power: 4617,
          },
          {
            id: "nf6qcb",
            name: "Kakashi",
            location: "Kiri",
            health: "Injured",
            power: 5077,
          },
          {
            id: "6frjkg",
            name: "Sakura",
            location: "Konoha",
            health: "Injured",
            power: 5383,
          },
          {
            id: "qx2ncb",
            name: "Tsunade",
            location: "Suna",
            health: "Injured",
            power: 2813,
          },
          {
            id: "7zb5e6",
            name: "Sakura",
            location: "Iwa",
            health: "Critical",
            power: 1368,
          },
          {
            id: "ftmed1",
            name: "Hinata",
            location: "Iwa",
            health: "Healthy",
            power: 1869,
          },
          {
            id: "ppgkji",
            name: "Rock Lee",
            location: "Iwa",
            health: "Injured",
            power: 9016,
          },
          {
            id: "m8lcyh",
            name: "Madara",
            location: "Kiri",
            health: "Healthy",
            power: 4126,
          },
          {
            id: "3gbg8k",
            name: "Kiba",
            location: "Kiri",
            health: "Critical",
            power: 1786,
          },
          {
            id: "ztx4vq",
            name: "Itachi",
            location: "Iwa",
            health: "Critical",
            power: 4668,
          },
          {
            id: "8zb6yh",
            name: "Obito",
            location: "Iwa",
            health: "Injured",
            power: 2904,
          },
        ]),
    })
  ) as jest.Mock;
});
test("renders learn react link", async () => {
  render(<App />);
  const searchElement = screen.getByTestId("searchInputId");
  expect(searchElement).toBeInTheDocument();


  waitFor(() => {
    // initially after data is loaded expect all the values to be in the document
    const madaraNameElement = screen.queryByTestId("m8lcyh");
    expect(madaraNameElement).toBeInTheDocument();
    const ItachiNameElement = screen.queryByTestId("ztx4vq");
    expect(ItachiNameElement).toBeInTheDocument();
  });

  // search for Madara
  await userEvent.type(searchElement, "Madara");

  waitFor(() => {
    const madaraNameElement = screen.queryByTestId("m8lcyh");
    expect(madaraNameElement).toBeInTheDocument();
  });

  // when searched for madara, expect itachi element not to be in the document
  const ItachiNameElement = screen.queryByTestId("ztx4vq");
  expect(ItachiNameElement).not.toBeInTheDocument();

});
