
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class RenkinjuziInternal extends internal(srv.renkinjuzi, () => ({})) {}

export class RenkinjuziEndpoint extends endpoint(srv.renkinjuzi, () => ({})) {}
  