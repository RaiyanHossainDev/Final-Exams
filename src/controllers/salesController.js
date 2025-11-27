const salesModel = require("../models/salesModel");


const sales = async (req, res) => {
    try { 
        const { monthly , yearly , weekly, L7D } = req.body;
        let list = [];
        const now = new Date();


        if (!monthly && !yearly && !weekly && !L7D) {
            return res.status(400).json({ message: "At least one field is required" });
        }

        if (monthly) {
            const firstDayUTC = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
            const monthlySales = await salesModel.find({
                productDate: { $gte: firstDayUTC, $lte: now }
            });
            list = list.concat(monthlySales);
        }

        if (yearly) {
            const firstDayUTC = new Date(Date.UTC(now.getUTCFullYear(), 0, 1));
            const yearlySales = await salesModel.find({
                productDate: { $gte: firstDayUTC, $lte: now }
            });
            list = list.concat(yearlySales);
        }
        if (weekly) {
            const firstDayUTC = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - now.getUTCDay()));
            const weeklySales = await salesModel.find({
                productDate: { $gte: firstDayUTC, $lte: now }
            });
            list = list.concat(weeklySales);
        }
        if (L7D) {
            const sevenDaysAgoUTC = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 7));
            const last7DSales = await salesModel.find({
                productDate: { $gte: sevenDaysAgoUTC, $lte: now }
            });
            list = list.concat(last7DSales);
        }
        res.status(200).send(list);
    }
    catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}


module.exports = {
    sales
};