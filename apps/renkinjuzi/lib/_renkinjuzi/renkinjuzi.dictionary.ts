
import { serviceDictionary } from "akanjs/dictionary";

import type { RenkinjuziEndpoint } from "./renkinjuzi.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<RenkinjuziEndpoint>((fn) => ({}))
  .translate({});
