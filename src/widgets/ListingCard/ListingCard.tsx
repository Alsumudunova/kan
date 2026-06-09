import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

import type { Listing } from '../../shared/types/listing';

type Props = {
  listing: Listing;
  isOwner?: boolean;
  onDelete?: (id: number) => void;
};

const ListingCard = ({ listing, isOwner, onDelete }: Props) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  const isImage =
    listing.image.startsWith('data:image') ||
    listing.image.startsWith('blob:') ||
    listing.image.startsWith('http');

  useEffect(() => {
    const favorites: Listing[] = JSON.parse(
      localStorage.getItem('kan_favorites') || '[]'
    );

    setIsFavorite(favorites.some((item) => item.id === listing.id));
  }, [listing.id]);

  const handleFavorite = () => {
    const favorites: Listing[] = JSON.parse(
      localStorage.getItem('kan_favorites') || '[]'
    );

    if (isFavorite) {
      const updated = favorites.filter((item) => item.id !== listing.id);
      localStorage.setItem('kan_favorites', JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      localStorage.setItem(
        'kan_favorites',
        JSON.stringify([...favorites, listing])
      );
      setIsFavorite(true);
    }
  };

  return (
    <Card>
      <Image>
        <FavoriteButton type="button" onClick={handleFavorite}>
          {isFavorite ? '❤️' : '🤍'}
        </FavoriteButton>

        {isImage ? (
          <img src={listing.image} alt={listing.title} />
        ) : (
          listing.image
        )}
      </Image>

      <Body>
        <Category>{listing.category}</Category>

        <Title>{listing.title}</Title>

        <Info>📍 {listing.village}</Info>

        <Footer>
          <Price>{listing.price.toLocaleString()} сом</Price>

          <Button
            type="button"
            onClick={() => navigate(`/listing/${listing.id}`)}
          >
            Көрүү
          </Button>
        </Footer>

        {isOwner && (
          <OwnerActions>
            <EditButton type="button">
              Түзөтүү
            </EditButton>

            <DeleteButton
              type="button"
              onClick={() => onDelete?.(listing.id)}
            >
              Өчүрүү
            </DeleteButton>
          </OwnerActions>
        )}
      </Body>
    </Card>
  );
};

export default ListingCard;

const Card = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  overflow: hidden;

  transition: 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 35px rgba(15, 23, 42, 0.08);
  }
`;

const Image = styled.div`
  position: relative;
  height: 190px;
  background: #eef7ee;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 70px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 480px) {
    height: 220px;
  }
`;

const FavoriteButton = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;

  width: 42px;
  height: 42px;

  border: none;
  border-radius: 50%;
  background: white;

  font-size: 20px;
  z-index: 2;
  cursor: pointer;

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);

  transition: 0.2s;

  &:hover {
    transform: scale(1.08);
  }
`;

const Body = styled.div`
  padding: 22px;

  @media (max-width: 480px) {
    padding: 20px;
  }
`;

const Category = styled.span`
  color: #2e7d32;
  font-size: 14px;
  font-weight: 800;
`;

const Title = styled.h3`
  margin-top: 8px;
  font-size: 22px;
  line-height: 1.25;
  color: #111827;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

const Info = styled.p`
  margin-top: 10px;
  color: #6b7280;
  font-size: 15px;
`;

const Footer = styled.div`
  margin-top: 22px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;

  @media (max-width: 360px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Price = styled.strong`
  font-size: 20px;
  color: #111827;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const Button = styled.button`
  border: none;
  background: #2e7d32;
  color: white;

  padding: 10px 16px;
  border-radius: 12px;

  font-weight: 800;
  cursor: pointer;

  transition: 0.2s;

  &:hover {
    background: #256b29;
  }

  @media (max-width: 360px) {
    width: 100%;
  }
`;

const OwnerActions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;

  @media (max-width: 360px) {
    flex-direction: column;
  }
`;

const EditButton = styled.button`
  flex: 1;
  border: none;
  background: #f59e0b;
  color: white;

  padding: 10px;
  border-radius: 10px;

  font-weight: 800;
  cursor: pointer;
`;

const DeleteButton = styled.button`
  flex: 1;
  border: none;
  background: #ef4444;
  color: white;

  padding: 10px;
  border-radius: 10px;

  font-weight: 800;
  cursor: pointer;
`;