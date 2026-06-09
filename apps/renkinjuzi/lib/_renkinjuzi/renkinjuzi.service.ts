
import { serve } from "akanjs/service";

export class RenkinjuziService extends serve("renkinjuzi" as const, { serverMode: "batch" }, () => ({})) {}
