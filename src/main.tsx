import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Identity from "./pages/Identity.tsx";
import PortfolioProjects from "./components/PortfolioProjects.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ThemeProvider } from "./utils/index.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Identity />,
    errorElement: (
      <div className="font-bold text-2xl mt-10 ml-20">
        Sorry pages you are looking for are not exist
      </div>
    ),
  },
  {
    path: "/portfolioprojects",
    element: <PortfolioProjects />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
);
