import { useEffect, useState } from 'react';
import styled from 'styled-components';

import Header from '../../widgets/Header/Header';
import ListingCard from '../../widgets/ListingCard/ListingCard';
import { Container } from '../../shared/ui/Container/Container';
import type { Listing } from '../../shared/types/listing';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState<Listing[]>([]);

  useEffect(() => {
    const data: Listing[] = JSON.parse(
      localStorage.getItem('kan_favorites') || '[]'
    );

    setFavorites(data);
  }, []);

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <Top>
            <Title>Тандалгандар ❤️</Title>
            <Count>Жалпы: {favorites.length}</Count>
          </Top>

          {favorites.length > 0 ? (
            <Grid>
              {favorites.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                />
              ))}
            </Grid>
          ) : (
            <EmptyCard>
              <EmptyIcon>🤍</EmptyIcon>
              <EmptyTitle>Тандалган жарыялар жок</EmptyTitle>
              <EmptyText>
                Жаккан жарыяларыңызды жүрөкчө менен белгилеп коюңуз.
              </EmptyText>
            </EmptyCard>
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default FavoritesPage;

const Wrapper = styled.div`
  padding: 50px 0 90px;

  @media (max-width: 768px) {
    padding: 35px 0 60px;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  margin-bottom: 30px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Title = styled.h1`
  font-size: 42px;
  color: #111827;

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Count = styled.span`
  background: #eef7ee;
  color: #2e7d32;
  padding: 10px 16px;
  border-radius: 999px;
  font-weight: 800;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;

  @media (max-width: 1000px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 28px;

  padding: 50px 30px;
  text-align: center;
`;

const EmptyIcon = styled.div`
  font-size: 56px;
  margin-bottom: 16px;
`;

const EmptyTitle = styled.h2`
  font-size: 28px;
  margin-bottom: 10px;

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const EmptyText = styled.p`
  color: #6b7280;
  font-size: 18px;
`;