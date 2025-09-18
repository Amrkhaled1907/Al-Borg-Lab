import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GoogleOAuthProvider } from "@react-oauth/google";


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <GoogleOAuthProvider clientId="771633191280-arhkgbs9iq32cj40dtfh69l0umoatten.apps.googleusercontent.com">
    
    <App />
  </GoogleOAuthProvider>
);
