import { model } from "mongoose";
import HoldingSchema from "../schemas/Holding.schema.js";

const HoldingModel = new model("holdings", HoldingSchema);

export default HoldingModel;