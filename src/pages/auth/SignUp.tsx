import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styled from "styled-components";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import { PrimaryButton } from "../../components/common/Button";
import { Title } from "../../components/common/Typography";

/* ---------- Inline Styles ---------- */

const ErrorText = styled.p`
  color: #d32f2f;
  font-size: 13px;
  margin-bottom: 10px;
`;

const SuccessText = styled.p`
  color: #2e7d32;
  font-size: 14px;
  margin-top: 14px;
  text-align: center;
  font-weight: 500;
`;

const PasswordWrapper = styled.div`
  position: relative;
`;

const EyeIcon = styled.span`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 18px;
  user-select: none;
`;

/* ---------- Component ---------- */

const SignUp = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const validate = () => {
    if (!email) {
      setError("Email is required");
      return false;
    }

    if (!email.includes("@")) {
      setError("Email must contain '@'");
      return false;
    }

    // ✅ Password: min 8 chars + 1 uppercase
    const passwordRegex = /^(?=.*[A-Z]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setError(
        "Password must be at least 8 characters and include 1 uppercase letter"
      );
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    // Simulate successful signup
    setSuccess(true);

    // Redirect to login after success
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <AuthLayout>
      <Title>Sign Up</Title>

      <Input placeholder="Full Name" />

      <Input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input placeholder="Mobile Number" />

      <PasswordWrapper>
        <Input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <EyeIcon onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "🙈" : "👁️"}
        </EyeIcon>
      </PasswordWrapper>

      {error && <ErrorText>{error}</ErrorText>}

      <PrimaryButton onClick={handleSubmit}>
        Create Account
      </PrimaryButton>

      {success && (
        <SuccessText>
          Signup successful ✔ Redirecting to login…
        </SuccessText>
      )}
    </AuthLayout>
  );
};

export default SignUp;
