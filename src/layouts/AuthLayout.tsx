import styled from "styled-components";
import authImage from "../assets/images/auth-image.svg";
import logo from "../assets/images/logo.svg";

const Wrapper = styled.div`
  display: flex;
  height: 100vh;
  background: #f5f6fa;
`;

const Left = styled.div`
  width: 50%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Right = styled.div`
  width: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Card = styled.div`
  width: 380px;
  padding: 36px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  text-align: center;
`;

const Logo = styled.img`
  width: 140px;
  margin-bottom: 20px;
`;

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <Wrapper>
    <Left>
      <img src={authImage} />
    </Left>
    <Right>
      <Card>
        <Logo src={logo} />
        {children}
      </Card>
    </Right>
  </Wrapper>
);

export default AuthLayout;
