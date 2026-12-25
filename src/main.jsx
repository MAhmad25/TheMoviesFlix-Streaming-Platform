import { scan } from "react-scan";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store/store.jsx";
import AnalyticsTracker from "./analytics/AnalyticsTracker.jsx";
import { initializeAnalytics } from "./analytics/posthog.js";
import { dismissSplashWhenReady } from "./utils/initialLoad.js";
import { setGlassTempo } from "./Components/liquid-glass/engine";

if (import.meta.env.DEV) {
      scan({ enabled: true });
}

setGlassTempo("quick");
initializeAnalytics();

createRoot(document.getElementById("root")).render(
      <Provider store={store}>
            <BrowserRouter>
                  <AnalyticsTracker />
                  <App />
            </BrowserRouter>
      </Provider>
);

dismissSplashWhenReady();
