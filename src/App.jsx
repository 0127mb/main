import "./App.css";
import Libary from "./features/courses/src/Libary"; 
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Rootpage from "./features/common/Rootpage";
import Kurs from "./features/Libary/src/Kurs";
import Asosiy from "./features/main/Asosiy";
// import New from "./features/news/New";
const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/main/libary" replace /> },
  {
    path: "/main",
    element: <Rootpage></Rootpage>,
    children: [
      { path: "libary", element: <Libary></Libary> },
      { path: "courses", element: <Kurs></Kurs> },
      {path: "asosiy", element: <Asosiy></Asosiy>},
      // {path: "news", element: <New></New>}
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
