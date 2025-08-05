import { RouterProvider } from "react-router-dom";
import "./App.css";
import { RootRoutes } from "./routes/AppRouter";

function App() {
  return <RouterProvider router={RootRoutes} />;
}

export default App;
