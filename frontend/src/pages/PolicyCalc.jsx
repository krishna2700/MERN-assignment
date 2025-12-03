import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import PageLayout from "../layout/PageLayout";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function PolicyCalc() {
  const [form, setForm] = useState({
    premium: "",
    term: "",
    age: "",
    sumAssured: "",
    policyType: "",
  });

  const navigate = useNavigate();

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const calculate = async () => {
    try {
      const res = await API.post("/policy/calculate", form);

      navigate("/illustration", {
        state: {
          data: res.data.result,
        },
      });
    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.errors?.join(", ") || "Validation failed");
    }
  };

  return (
    <PageLayout title="Policy Calculation">
      <Input
        label="Premium"
        name="premium"
        type="number"
        placeholder="Enter Premium Amount"
        onChange={update}
      />

      <Input
        label="Term (years)"
        name="term"
        type="number"
        placeholder="Enter Term"
        onChange={update}
      />

      <Input
        label="Age"
        name="age"
        type="number"
        placeholder="Enter Age"
        onChange={update}
      />

      <Input
        label="Sum Assured"
        name="sumAssured"
        type="number"
        placeholder="Enter Sum Assured"
        onChange={update}
      />

      {/* POLICY TYPE DROPDOWN (MANDATORY FIELD) */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-1 font-medium">
          Policy Type
        </label>
        <select
          name="policyType"
          onChange={update}
          className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        >
          <option value="">-- Select Policy Type --</option>
          <option value="TERM">TERM</option>
          <option value="ENDOWMENT">ENDOWMENT</option>
          <option value="MONEY_BACK">MONEY BACK</option>
        </select>
      </div>

      <Button onClick={calculate}>Generate Illustration</Button>
    </PageLayout>
  );
}
