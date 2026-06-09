import styled from 'styled-components';
import Header from '../../widgets/Header/Header';
import SearchBar from '../../widgets/SearchBar/SearchBar';
import CategoryGrid from '../../widgets/CategoryGrid/CategoryGrid';
import LatestListings from '../../widgets/LatestListings/LatestListings';
import { Container } from '../../shared/ui/Container/Container';
import FeaturedBanner from '../../widgets/FeaturedBanner/FeaturedBanner';

const HomePage = () => {
  return (
    <>
      <Header />

      <Hero>
        <Container>
          <HeroContent>
            <Badge>KAN KG</Badge>

            <Title>
              Айыл чарба үчүн
              <br />
              эң чоң платформа
            </Title>

            <Subtitle>
              Мал, тоют, техника жана кызматтарды оңой тап.
            </Subtitle>

            <SearchBar />
          </HeroContent>
        </Container>
      </Hero>

      <Main>
        <Container>
          <CategoryGrid />
          <FeaturedBanner />
          <LatestListings />
        </Container>
      </Main>
    </>
  );
};

export default HomePage;

const Hero = styled.section`
  padding: 100px 0 60px;
  background: linear-gradient(180deg, #f8faf8 0%, #eef7ee 100%);

  @media (max-width: 768px) {
    padding: 60px 0 40px;
  }

  @media (max-width: 480px) {
    padding: 45px 0 32px;
  }
`;

const HeroContent = styled.div`
  max-width: 850px;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const Badge = styled.span`
  display: inline-flex;
  margin-bottom: 18px;
  padding: 8px 14px;

  background: white;
  color: #2e7d32;

  border: 1px solid #d7ead8;
  border-radius: 999px;

  font-size: 14px;
  font-weight: 800;
`;

const Title = styled.h1`
  font-size: 60px;
  max-width: 760px;
  line-height: 1.1;
  color: #111827;

  @media (max-width: 900px) {
    font-size: 48px;
  }

  @media (max-width: 768px) {
    max-width: 100%;
    font-size: 42px;
  }

  @media (max-width: 480px) {
    font-size: 34px;

    br {
      display: none;
    }
  }
`;

const Subtitle = styled.p`
  margin-top: 20px;
  font-size: 20px;
  color: #6b7280;

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const Main = styled.main`
  @media (max-width: 768px) {
    padding-bottom: 30px;
  }
`;