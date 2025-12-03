import { useState, useContext } from "react";
import API from "../api/api";
import Button from "../components/Button";
import Input from "../components/Input";
import PageLayout from "../layout/PageLayout";
import { AuthContext } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { setIsAuthenticated } = useContext(AuthContext);
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      await API.post("/auth/login", form);
      setIsAuthenticated(true);
      navigate("/calculate");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <PageLayout title="Login">
      <Input name="email" label="Email" onChange={update} />
      <Input
        name="password"
        label="Password"
        type="password"
        onChange={update}
      />

      <Button onClick={submit}>Login</Button>
    </PageLayout>
  );
}
