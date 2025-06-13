import React, { useState } from "react";
import { login } from "../../../api/authApi";

const Login = () => {
  const options = ["Devta", "Indra", "Kuber", "Human", "Yamraj"];
  const initialFormData = {
    username: "",
    role: "",
    password: "",
  };
  const [formData, setFormData] = useState(initialFormData);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await login(formData);
    console.log(response, formData);
  };
  return (
    <div className="flex items-center justify-center h-screen capitalize">
      <form
        onSubmit={handleLogin}
        className="flex items-center justify-center flex-col gap-8"
      >
        <div className="flex">
          <label htmlFor="role">Role: </label>
          <select
            name="role"
            className="outline-none"
            onChange={handleChange}
            value={formData.role}
          >
            <option>--Select</option>
            {options.map((opt, id) => {
              return (
                <option key={id} value={opt}>
                  {opt}
                </option>
              );
            })}
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="username">username: </label>
          <input
            value={formData.username}
            className="border rounded-md p-1"
            placeholder="Username"
            type="text"
            name="username"
            required
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">password: </label>
          <input
            value={formData.password}
            className="border rounded-md p-1"
            placeholder="Password"
            type="password"
            name="password"
            required
            onChange={handleChange}
          />
        </div>
        <button className="border rounded-md p-1">Login</button>
      </form>
    </div>
  );
};

export default Login;
