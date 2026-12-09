/* eslint-disable react-refresh/only-export-components -- entrada do SSR, não é componente de UI */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { PRERENDER_ROUTES, headFor } from "./lib/routes";

export { PRERENDER_ROUTES, headFor };

export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
