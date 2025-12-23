import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import Input from "../../components/common/Input";
import { PrimaryButton } from "../../components/common/Button";
import { Title } from "../../components/common/Typography";

const MobileVerify = () => {
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <Title>Sign Up</Title>
      <Input placeholder="Mobile Number" />
      <PrimaryButton onClick={() => navigate("/verify-otp")}>
        Send OTP
      </PrimaryButton>
    </AuthLayout>
  );
};

export default MobileVerify;
