import axios from "axios";
import DistrictData from "../models/districtDataModel.js";

const fetchAndCacheMGNREGAData = async (state) => {
  const apiKey = process.env.API_KEY;
  try {
    const res = await axios.get("https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2ff26ab722", {
      params: {
        "api-key": apiKey,
        format: "json",
        "filters[state_name]": state,
        limit: 10000,
      },
    });

    const records = res.data.records || [];

    await DistrictData.deleteMany({ state_name: state });
    await DistrictData.insertMany(records);
    console.log(`✅ Cached ${records.length} records for ${state}`);
  } catch (err) {
    console.error("❌ Error fetching data:", err.message);
  }
};

export default fetchAndCacheMGNREGAData;
