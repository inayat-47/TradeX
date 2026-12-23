import { model } from "mongoose";
import OrderSchema from "../schemas/Order.schema.js";

const OrderModel = new model("orders", OrderSchema);

export default OrderModel;