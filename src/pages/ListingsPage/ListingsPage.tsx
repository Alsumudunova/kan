import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styled from 'styled-components';

import Header from '../../widgets/Header/Header';
import ListingCard from '../../widgets/ListingCard/ListingCard';
import { Container } from '../../shared/ui/Container/Container';
import { listings } from '../../shared/constants/listings';
import { villages } from '../../shared/constants/villages';
import { categories } from '../../shared/constants/categories';
import type { Listing } from '../../shared/types/listing';

const ListingsPage = () => {
  const [searchParams] = useSearchParams();

  const [allListings, setAllListings] = useState<Listing[]>([]);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [village, setVillage] = useState(searchParams.get('village') || '');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const savedListings: Listing[] = JSON.parse(
      localStorage.getItem('kan_listings') || '[]'
    );

    setAllListings([...savedListings, ...listings]);
  }, []);

  const filteredListings = useMemo(() => {
    return allListings.filter((listing) => {
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        listing.title.toLowerCase().includes(searchValue) ||
        listing.category.toLowerCase().includes(searchValue) ||
        listing.village.toLowerCase().includes(searchValue);

      const matchesVillage = village
        ? listing.village === village
        : true;

      const matchesCategory = category
        ? listing.category === category
        : true;

      return matchesSearch && matchesVillage && matchesCategory;
    });
  }, [allListings, search, village, category]);

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <Top>
            <Title>Бардык жарыялар</Title>
            <Count>Жалпы: {filteredListings.length}</Count>
          </Top>

          <Filters>
            <Input
              placeholder="Издөө: уй, тоют, трактор..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <Select
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            >
              <option value="">Бардык айылдар</option>
              {villages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>

            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Бардык категориялар</option>
              {categories.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </Select>

            <ClearButton
              type="button"
              onClick={() => {
                setSearch('');
                setVillage('');
                setCategory('');
              }}
            >
              Тазалоо
            </ClearButton>
          </Filters>

          {filteredListings.length > 0 ? (
            <Grid>
              {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </Grid>
          ) : (
            <EmptyCard>
              <EmptyTitle>Жарыя табылган жок</EmptyTitle>
              <EmptyText>Башка сөз же фильтр менен издеп көрүңүз.</EmptyText>
            </EmptyCard>
          )}
        </Wrapper>
      </Container>
    </>
  );
};

export default ListingsPage;

const Wrapper = styled.div`
  padding: 50px 0 90px;

  @media (max-width: 768px) {
    padding: 35px 0 60px;
  }
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const Title = styled.h1`
  font-size: 42px;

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
  height: fit-content;
`;

const Filters = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  padding: 18px;
  margin-bottom: 30px;

  display: grid;
  grid-template-columns: 1fr 220px 240px 130px;
  gap: 14px;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  height: 54px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 0 16px;
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: #2e7d32;
  }
`;

const Select = styled.select`
  height: 54px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 0 16px;
  font-size: 16px;
  background: white;
  outline: none;

  &:focus {
    border-color: #2e7d32;
  }
`;

const ClearButton = styled.button`
  border: none;
  background: #eef7ee;
  color: #2e7d32;
  border-radius: 14px;
  font-weight: 800;
  cursor: pointer;

  @media (max-width: 560px) {
    height: 54px;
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
`;