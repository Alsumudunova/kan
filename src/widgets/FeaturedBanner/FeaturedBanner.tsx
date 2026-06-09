import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const FeaturedBanner = () => {
  const navigate = useNavigate();

  return (
    <Wrapper>
      <Content>
        <Tag>Популярдуу жарыя</Tag>

        <Title>Сүттүү уй сатылат</Title>

        <Description>
          Ден соолугу жакшы, күнүнө 15 литрге чейин сүт берет.
        </Description>

        <Price>85 000 сом</Price>

        <Button onClick={() => navigate('/listing/1')}>
          Толук маалымат
        </Button>
      </Content>

      <Image>🐄</Image>
    </Wrapper>
  );
};

export default FeaturedBanner;

const Wrapper = styled.div`
  background: linear-gradient(135deg, #ffffff 0%, #eef7ee 100%);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 42px;
  margin: 50px 0;

  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;

  overflow: hidden;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 30px;
    margin: 35px 0;
  }

  @media (max-width: 480px) {
    padding: 24px;
    border-radius: 24px;
  }
`;

const Content = styled.div`
  max-width: 520px;
  position: relative;
  z-index: 2;
`;

const Tag = styled.span`
  display: inline-flex;
  padding: 8px 14px;
  border-radius: 999px;

  background: white;
  color: #2e7d32;
  border: 1px solid #d7ead8;

  font-size: 14px;
  font-weight: 800;
`;

const Title = styled.h2`
  font-size: 42px;
  margin-top: 14px;
  color: #111827;
  line-height: 1.15;

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Description = styled.p`
  margin-top: 15px;
  color: #6b7280;
  line-height: 1.7;
  font-size: 17px;

  @media (max-width: 480px) {
    font-size: 15px;
  }
`;

const Price = styled.h3`
  margin-top: 20px;
  font-size: 32px;
  color: #2e7d32;

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Button = styled.button`
  margin-top: 22px;
  border: none;
  background: #2e7d32;
  color: white;

  padding: 14px 24px;
  border-radius: 14px;

  font-weight: 800;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #256b29;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;

const Image = styled.div`
  font-size: 140px;
  line-height: 1;

  @media (max-width: 768px) {
    align-self: center;
    font-size: 110px;
  }

  @media (max-width: 480px) {
    font-size: 90px;
  }
`;