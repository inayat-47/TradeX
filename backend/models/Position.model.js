import { model } from 'mongoose'
import PositionSchema from '../schemas/Position.schema.js'

const PositionModel = new model("positions", PositionSchema);

export default PositionModel;