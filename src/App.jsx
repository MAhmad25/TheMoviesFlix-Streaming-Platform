import { useEffect } from "react";
import { StarDefinition } from "./Components/icons";
import RouterHandler from "../src/routes/RouterHandler";
import { markAppMounted } from "./utils/initialLoad";

const App = () => {
      useEffect(() => {
            markAppMounted();
      }, []);

      return (
            <section className="bg-[#300b07]">
                  <StarDefinition />
                  <RouterHandler />
            </section>
      );
};

export default App;
