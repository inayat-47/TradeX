import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from 'cors'
import bodyParser from 'body-parser'
import PositionModel from './models/Position.model.js'
import HoldingModel from './models/Holding.model.js'
import OrderModel from './models/Order.model.js'

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(
    cors({
        origin: ["http://localhost:3001", "http://localhost:3002"],
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);
app.use(bodyParser.json());

// app.get('/addHolding', async (req, res) => {
//     let tmpHolding = [
//         {
//             product: "CNC",
//             name: "EVEREADY",
//             qty: 2,
//             avg: 316.27,
//             price: 312.35,
//             net: "+0.58%",
//             day: "-1.24%",
//             isLoss: true,
//         },
//         {
//             product: "CNC",
//             name: "JUBLFOOD",
//             qty: 1,
//             avg: 3124.75,
//             price: 3082.65,
//             net: "+10.04%",
//             day: "-1.35%",
//             isLoss: true,
//         },
//     ];

//     tmpHolding.forEach((item) => {
//         let newHolding = new PositionModel({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//         });

//         newHolding.save();
//     });
//     res.send('Data saved');
// });

app.get("/allHoldings", async (req, res) => {
    let allHoldings = await HoldingModel.find({});
    res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
    let allPosition = await PositionModel.find({});
    res.json(allPosition);
});

app.post("/newOrder", async (req, res) => {
    try {

        const { name, qty, price, mode } = req.body;

        if (mode === "Sell") {
            const holding = await HoldingModel.findOne({ name: name });
            if (!holding || holding.qty < qty) {
                return res.status(400).json({
                    message: "Insufficient stock quantity"
                });
            }

            holding.qty -= qty;
            await holding.save();
        }

        let newOrder = new OrderModel({
            name: name,
            qty: qty,
            price: price,
            mode: mode
        });

        newOrder.save();
        res.status(200).json({ message: "Order saved successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

app.listen(PORT, async () => {
    console.log(`Server running at http://localhost:${PORT}`);
    await mongoose.connect(MONGO_URI);
    console.log("Database connection successful");
});