import { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { routes } from "./routes";

function App() {
  const element = useRoutes(routes);

  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      {element}
    </Suspense>
  );
}

export default App;
