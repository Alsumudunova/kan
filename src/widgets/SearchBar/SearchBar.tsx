import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

import { villages } from '../../shared/constants/villages';

const SearchBar = () => {
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [village, setVillage] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set('search', search.trim());
    }

    if (village) {
      params.set('village', village);
    }

    navigate(`/listings?${params.toString()}`);
  };

  return (
    <Wrapper>
      <InputWrapper>
        <SearchIcon>
          <FaSearch />
        </SearchIcon>

        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Эмне издеп жатасыз? Мисалы: уй, тоют, трактор..."
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch();
            }
          }}
        />
      </InputWrapper>

      <SelectWrapper>
        <LocationIcon>
          <FaMapMarkerAlt />
        </LocationIcon>

        <Select
          value={village}
          onChange={(e) => setVillage(e.target.value)}
        >
          <option value="">Бардык айылдар</option>

          {villages.map((village) => (
            <option key={village} value={village}>
              {village}
            </option>
          ))}
        </Select>
      </SelectWrapper>

      <Button type="button" onClick={handleSearch}>
        <FaSearch />
        <span>Издөө</span>
      </Button>
    </Wrapper>
  );
};

export default SearchBar;

const Wrapper = styled.div`
  margin-top: 40px;
  background: white;
  padding: 18px;
  border-radius: 24px;
  display: grid;
  grid-template-columns: 1fr 240px 150px;
  gap: 14px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }

  @media (max-width: 480px) {
    padding: 14px;
    border-radius: 20px;
  }
`;

const InputWrapper = styled.div`
  position: relative;
`;

const SearchIcon = styled.div`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  font-size: 16px;
`;

const SearchInput = styled.input`
  width: 100%;
  height: 56px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding-left: 50px;
  padding-right: 16px;
  font-size: 16px;
  outline: none;
  transition: 0.2s;

  &:focus {
    border-color: #2e7d32;
  }
`;

const SelectWrapper = styled.div`
  position: relative;
`;

const LocationIcon = styled.div`
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: #2e7d32;
  font-size: 16px;
`;

const Select = styled.select`
  width: 100%;
  height: 56px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding-left: 48px;
  padding-right: 16px;
  font-size: 16px;
  background: white;
  outline: none;
  transition: 0.2s;

  &:focus {
    border-color: #2e7d32;
  }
`;

const Button = styled.button`
  border: none;
  border-radius: 14px;
  background: #2e7d32;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #256b29;
  }

  @media (max-width: 900px) {
    height: 56px;
  }
`;