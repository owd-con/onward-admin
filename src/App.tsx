import React from "react";
import { useSelector } from "react-redux";

import AuthorizedRouter from "./screens/authorized/router";
import UnauthorizedRouter from "./screens/unauthorized/router";
import type { RootState } from "./services/reducer";

const App = () => {
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth?.authenticated
  );

  React.useEffect(() => {}, []);

  console.log(isAuthenticated);

  return (
    <React.Fragment>
      {isAuthenticated ? <AuthorizedRouter /> : <UnauthorizedRouter />}
    </React.Fragment>
  );
};

export default App;
