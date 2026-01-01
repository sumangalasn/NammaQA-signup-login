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
  margin-bottom: 18px;

  input {
    height: 42px;
    border-radius: 22px;
    text-align: center;
  }
`;

const ButtonWrapper = styled.div`
  display: flex;
  justify-content: center;

  button {
    width: 160px;
    height: 40px;
    font-size: 14px;
    border-radius: 8px;
  }
`;

const PasswordLink = styled.p`
  margin-top: 18px;
  font-size: 13px;
  text-align: center;
  color: #333;
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    color: #1b2a80;
  }
`;

/* ---------- Component ---------- */

const MobileVerify = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <Container>
        {/* Tabs */}
        <Tabs>
          <Tab active>Sign Up</Tab>
          <Tab onClick={() => navigate("/login")}>Login</Tab>
        </Tabs>

        {/* Mobile Input */}
        <InputWrapper>
          <Input placeholder="Mobile number" />
        </InputWrapper>

        {/* Generate OTP Button */}
        <ButtonWrapper>
          <PrimaryButton onClick={() => navigate("/verify-otp")}>
            Generate OTP
          </PrimaryButton>
        </ButtonWrapper>

        {/* Login with Password */}
        <PasswordLink onClick={() => navigate("/login-password")}>
          Log in with Password
        </PasswordLink>
      </Container>
    </AuthLayout>
  );
};

export default MobileVerify;
