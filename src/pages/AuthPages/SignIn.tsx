import PageMeta from "../../components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "../../components/auth/SignInForm";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";

export default function SignIn() {
  const [email, setEmail] = useState("admin@boutique.com");
  const [password, setPassword] = useState("123");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
  };

  return (
    <>
      <PageMeta
        title="Sign In | Royal Boutique Admin"
        description="Login page for the Royal Boutique Admin Dashboard"
      />
      <AuthLayout>
        <SignInForm
          submit={submit}
          email={email}
          password={password}
          loading={loading}
          onChange={handleChange}
        />
      </AuthLayout>
    </>
  );
}
