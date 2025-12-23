import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styled from "styled-components";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import { PrimaryButton, OutlineButton } from "../../components/common/Button";
import { Title, TextLink } from "../../components/common/Typography";

/* ---------- Inline Styles ---------- */

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 14px;
`;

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

const Login = () => {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const validatePassword = () => {
    // ✅ Same rule as Signup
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

  const handleLogin = () => {
    if (!validatePassword()) return;

    // ✅ Show success message
    setSuccess(true);

    // ✅ Redirect after short delay
    setTimeout(() => {
      navigate("/home");
    }, 1500);
  };

  return (
    <AuthLayout>
      <Title>Log In</Title>

      <Input placeholder="Email or Mobile" />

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

      <Row>
        <label>
          <input type="checkbox" /> Remember me
        </label>
        <span style={{ color: "#1a237e", cursor: "pointer" }}>
          Forgot password?
        </span>
      </Row>

      <PrimaryButton onClick={handleLogin}>
        Login
      </PrimaryButton>

      {success && (
        <SuccessText>
          Login successful ✔ Redirecting to home…
        </SuccessText>
      )}

      <OutlineButton onClick={() => navigate("/verify-otp")}>
        Login with OTP
      </OutlineButton>

      <TextLink onClick={() => navigate("/")}>
        Create new account
      </TextLink>
    </AuthLayout>
  );
};

export default Login;
