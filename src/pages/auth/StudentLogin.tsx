import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import { PrimaryButton, OutlineButton } from "../../components/common/Button";
import { Title, TextLink } from "../../components/common/Typography";

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 14px;
`;

const Or = styled.p`
  text-align: center;
  margin: 12px 0;
  font-size: 13px;
`;

const StudentLogin = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <Title>Students Login</Title>

      <Input placeholder="Email" />
      <Input type="password" placeholder="Password" />

      <Row>
        <label>
          <input type="checkbox" /> Remember me
        </label>
        <span style={{ color: "#1a237e", cursor: "pointer" }}>
          Forgot Password?
        </span>
      </Row>

      <PrimaryButton onClick={() => navigate("/home")}>
        Log In
      </PrimaryButton>

      <Or>OR</Or>

      <OutlineButton onClick={() => navigate("/otp")}>
        Login with OTP
      </OutlineButton>

      <TextLink onClick={() => navigate("/signup")}>
        Don’t have an account? Sign Up
      </TextLink>
    </AuthLayout>
  );
};

export default StudentLogin;
