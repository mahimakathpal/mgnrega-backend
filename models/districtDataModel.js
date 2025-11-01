import mongoose from "mongoose";

const districtSchema = new mongoose.Schema({
  state_name: String,
  district_name: String,
  fin_year: String,
  month: String,
  Approved_Labour_Budget: String,
  Total_Exp: String,
  Wages: String,
  Average_Wage_rate_per_day_per_person: String,
  Total_Households_Worked: String,
  Total_Individuals_Worked: String,
  Women_Persondays: String,
  SC_persondays: String,
  ST_persondays: String,
  Number_of_Completed_Works: String,
  Number_of_Ongoing_Works: String,
  percentage_payments_gererated_within_15_days: String,
}, { timestamps: true });

export default mongoose.model("DistrictData", districtSchema);
