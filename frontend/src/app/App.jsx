import React, { useEffect } from "react";
import { RouterProvider } from "react-router";
import { appRouter } from "./app.routes";

export default function App() {
    return <RouterProvider router={appRouter} />;
}