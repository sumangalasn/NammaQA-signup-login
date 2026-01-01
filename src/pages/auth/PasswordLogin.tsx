import { useNavigate } from "react-router-dom";
import styled from "styled-components";

import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import { PrimaryButton } from "../../components/common/Button";

/* ---------- Styled Components ---------- */

const Container = styled.div`
  max-width: 360px;
  margin-top: 40px;
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  gap: 28px;
  margin-bottom: 22px;
`;

const Tab = styled.span<{ active?: boolean }>`
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  color: ${(props) => (props.active ? "#000" : "#999")};
  border-bottom: ${(props) =>
    props.active ? "2px solid #000" : "none"};
  padding-bottom: 6px;
`;

const InputWrapper = styled.div`
  margin-bottom: 16px;

  input {
    height: 42px;
    border-radius: 22px;
    text-align: center;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 10px;

  button {
    width: 160px;
    height: 40px;
    font-size: 14px;
    border-radius: 8px;
  }
`;

const ForgotPassword = styled.p`
  margin-top: 14px;
  font-size: 13px;
  text-align: center;
  color: #1b2a80;
  cursor: pointer;
  text-decoration: underline;
`;

/* ---------- Component ---------- */

const PasswordLogin = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <Container>
        {/* Tabs */}
        <Tabs>
          <Tab onClick={() => navigate("/")}>Sign Up</Tab>
          <Tab active>Login</Tab>
        </Tabs>

        {/* Mobile Number */}
        <InputWrapper>
          <Input placeholder="Mobile number / Email" />
        </InputWrapper>

        {/* Password */}
        <InputWrapper>
          <Input type="password" placeholder="Password" />
        </InputWrapper>

        {/* Login Button */}
        <ButtonWrapper>
          <PrimaryButton onClick={() => navigate("/home")}>
            Login
          </PrimaryButton>
        </ButtonWrapper>

        {/* Forgot Password */}
        <ForgotPassword onClick={() => navigate("/login")}>
          Login with OTP
        </ForgotPassword>
      </Container>
    </AuthLayout>
  );
};

export default PasswordLogin;
