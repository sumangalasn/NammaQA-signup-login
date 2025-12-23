import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Wrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  background: #1a237e;
  color: white;
  border: none;
  border-radius: 6px;
`;

const Home = () => {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <h2>HOMEPAGE</h2>
      <Button onClick={() => navigate("/")}>Logout</Button>
    </Wrapper>
  );
};

export default Home;
