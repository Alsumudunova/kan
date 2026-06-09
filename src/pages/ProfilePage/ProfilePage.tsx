import { useEffect, useState } from 'react';
import styled from 'styled-components';

import Header from '../../widgets/Header/Header';
import ListingCard from '../../widgets/ListingCard/ListingCard';
import { Container } from '../../shared/ui/Container/Container';
import type { Listing } from '../../shared/types/listing';

type User = {
  fullName: string;
  phone: string;
  password: string;
};

const ProfilePage = () => {
  const [user, setUser] = useState<User | null>(null);
  const [myListings, setMyListings] = useState<Listing[]>([]);

  useEffect(() => {
    const currentUser = localStorage.getItem('current_user');

    if (currentUser) {
      const parsedUser = JSON.parse(currentUser);
      setUser(parsedUser);

      const savedListings: Listing[] = JSON.parse(
        localStorage.getItem('kan_listings') || '[]'
      );

      const filteredListings = savedListings.filter(
        (listing) => listing.phone === parsedUser.phone
      );

      setMyListings(filteredListings);
    }
  }, []);

  const handleDelete = (id: number) => {
    const confirmDelete = confirm('Бул жарыяны өчүрөсүзбү?');

    if (!confirmDelete) return;

    const updatedMyListings = myListings.filter((item) => item.id !== id);
    setMyListings(updatedMyListings);

    const allListings: Listing[] = JSON.parse(
      localStorage.getItem('kan_listings') || '[]'
    );

    const updatedAllListings = allListings.filter((item) => item.id !== id);

    localStorage.setItem('kan_listings', JSON.stringify(updatedAllListings));
  };

  if (!user) {
    return (
      <>
        <Header />

        <Container>
          <EmptyWrapper>
            <Title>Профиль</Title>
            <EmptyText>Профилди көрүү үчүн кирүү керек.</EmptyText>
          </EmptyWrapper>
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <ProfileCard>
            <Avatar>{user.fullName.charAt(0).toUpperCase()}</Avatar>

            <Info>
              <Title>{user.fullName}</Title>
              <Phone>{user.phone}</Phone>
              <Count>Жарыялар: {myListings.length}</Count>
            </Info>
          </ProfileCard>

          <Top>
            <SectionTitle>Менин жарыяларым</SectionTitle>
          </Top>

          {myListings.length > 0 ? (
            <Grid>
              {myListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  isOwner
                  onDelete={handleDelete}
                />
              ))}
            </Grid>
          ) : (
            <EmptyCard>
              <EmptyTitle>Азырынча жарыя жок</EmptyTitle>
              <EmptyText>Сиз азырынча жарыя кошо элексиз.</EmptyText>
            </EmptyCard>
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default ProfilePage;

const Wrapper = styled.div`
  padding: 50px 0 90px;

  @media (max-width: 768px) {
    padding: 30px 0 60px;
  }
`;

const EmptyWrapper = styled.div`
  padding: 60px 0;

  @media (max-width: 480px) {
    padding: 40px 0;
  }
`;

const ProfileCard = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 30px;
  display: flex;
  align-items: center;
  gap: 22px;
  margin-bottom: 40px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    padding: 24px;
  }
`;

const Avatar = styled.div`
  min-width: 76px;
  width: 76px;
  height: 76px;
  border-radius: 50%;
  background: #2e7d32;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34px;
  font-weight: 800;

  @media (max-width: 480px) {
    width: 66px;
    height: 66px;
    min-width: 66px;
    font-size: 30px;
  }
`;

const Info = styled.div`
  min-width: 0;
`;

const Title = styled.h1`
  font-size: 36px;
  word-break: break-word;

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Phone = styled.p`
  margin-top: 6px;
  color: #6b7280;
`;

const Count = styled.p`
  margin-top: 8px;
  color: #2e7d32;
  font-weight: 700;
`;

const Top = styled.div`
  margin-bottom: 25px;
`;

const SectionTitle = styled.h2`
  font-size: 32px;

  @media (max-width: 768px) {
    font-size: 28px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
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
  margin-bottom: 8px;
  font-size: 22px;
`;

const EmptyText = styled.p`
  color: #6b7280;
  font-size: 18px;
`;