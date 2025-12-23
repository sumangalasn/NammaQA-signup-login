import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useState } from "react";
import AuthLayout from "../../layouts/AuthLayout";
import { PrimaryButton } from "../../components/common/Button";
import { Title } from "../../components/common/Typography";

const OtpRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;

  input {
    width: 44px;
    height: 44px;
    text-align: center;
    font-size: 18px;
    border-radius: 6px;
    border: 1px solid #ccc;
  }
`;

const SuccessText = styled.p`
  margin-top: 14px;
  color: #2e7d32;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
`;

const OtpVerify = () => {
  const navigate = useNavigate();
  const [verified, setVerified] = useState(false);

  const handleVerify = () => {
    // ✅ simulate OTP verification success
    setVerified(true);

    // ✅ redirect after short delay
    setTimeout(() => {
      navigate("/signup");
    }, 1500);
  };

  return (
    <AuthLayout>
      <Title>Verify OTP</Title>

      <OtpRow>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <input key={i} maxLength={1} />
        ))}
      </OtpRow>

      <PrimaryButton onClick={handleVerify}>
        Verify OTP
      </PrimaryButton>

      {verified && (
        <SuccessText>OTP verified successfully ✔</SuccessText>
      )}
    </AuthLayout>
  );
};

export default OtpVerify;
