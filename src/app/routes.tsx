import { createBrowserRouter } from "react-router-dom";

import { Layout } from "./Layout";

import Dashboard from "./Dashboard";
import Analytics from "./Analytics";
import Control from "./Control";
import Alerts from "./Alerts";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "analytics",
        element: <Analytics />,
      },
      {
        path: "control",
        element: <Control />,
      },
      {
        path: "alerts",
        element: <Alerts />,
      },
    ],
  },
]);