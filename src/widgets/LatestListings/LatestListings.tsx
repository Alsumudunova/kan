import { useEffect, useState } from 'react';
import styled from 'styled-components';

import ListingCard from '../ListingCard/ListingCard';
import { listings } from '../../shared/constants/listings';
import type { Listing } from '../../shared/types/listing';

const LatestListings = () => {
  const [allListings, setAllListings] = useState<Listing[]>([]);

  useEffect(() => {
    const savedListings: Listing[] = JSON.parse(
      localStorage.getItem('kan_listings') || '[]'
    );

    setAllListings([...savedListings, ...listings]);
  }, []);

  return (
    <Section>
      <Top>
        <Title>Акыркы жарыялар</Title>

        <Link type="button">
          Баарын көрүү
        </Link>
      </Top>

      {allListings.length > 0 ? (
        <Grid>
          {allListings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
            />
          ))}
        </Grid>
      ) : (
        <EmptyCard>
          <EmptyTitle>Жарыя жок</EmptyTitle>
          <EmptyText>Азырынча жарыя кошула элек.</EmptyText>
        </EmptyCard>
      )}
    </Section>
  );
};

export default LatestListings;

const Section = styled.section`
  padding: 20px 0 90px;

  @media (max-width: 768px) {
    padding: 10px 0 60px;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  margin-bottom: 28px;

  @media (max-width: 480px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const Title = styled.h2`
  font-size: 36px;
  color: #111827;

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Link = styled.button`
  border: none;
  background: #eef7ee;
  color: #2e7d32;

  padding: 10px 16px;
  border-radius: 12px;

  font-size: 16px;
  font-weight: 800;
  cursor: pointer;

  @media (max-width: 480px) {
    width: 100%;
  }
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
  border-radius: 24px;

  padding: 30px;
`;

const EmptyTitle = styled.h3`
  font-size: 22px;
  margin-bottom: 8px;
`;

const EmptyText = styled.p`
  color: #6b7280;
  font-size: 18px;
`;