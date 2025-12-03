import { useState } from "react";
import API from "../api/api";
import Button from "../components/Button";
import Input from "../components/Input";
import PageLayout from "../layout/PageLayout";

export default function Register() {
  const [form, setForm] = useState({});

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      await API.post("/auth/register", form);
      alert("Registered successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed");
    }
  };

  return (
    <PageLayout title="Register">
      <Input name="name" label="Name" onChange={update} />
      <Input name="email" label="Email" onChange={update} />
      <Input
        name="password"
        type="password"
        label="Password"
        onChange={update}
      />
      <Input name="mobile" label="Mobile" onChange={update} />
      <Input name="dob" label="DOB" onChange={update} />

      <Button onClick={submit}>Register</Button>
    </PageLayout>
  );
}
