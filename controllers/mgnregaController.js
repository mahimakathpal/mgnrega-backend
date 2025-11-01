import DistrictData from "../models/districtDataModel.js";
import axios from "axios";

export const getDistrictData = async (req, res) => {
  const { district } = req.query;

  try {
    const data = await DistrictData.find({ district_name: new RegExp(district, "i") });
    if (data.length === 0) {
      return res.status(404).json({ message: "No data found" });
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
