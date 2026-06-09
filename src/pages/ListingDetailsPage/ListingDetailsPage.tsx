import styled from 'styled-components';
import { useNavigate, useParams } from 'react-router-dom';

import Header from '../../widgets/Header/Header';
import { Container } from '../../shared/ui/Container/Container';
import { listings } from '../../shared/constants/listings';
import type { Listing } from '../../shared/types/listing';

const ListingDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const savedListings: Listing[] = JSON.parse(
    localStorage.getItem('kan_listings') || '[]'
  );

  const allListings = [...savedListings, ...listings];

  const listing = allListings.find((item) => item.id === Number(id));

  if (!listing) {
    return (
      <>
        <Header />

        <Container>
          <Wrapper>
            <BackButton onClick={() => navigate(-1)}>← Артка</BackButton>
            <Title>Жарыя табылган жок</Title>
          </Wrapper>
        </Container>
      </>
    );
  }

  const isImage =
    listing.image.startsWith('data:image') ||
    listing.image.startsWith('blob:') ||
    listing.image.startsWith('http');

  const phone = listing.phone?.replace(/\D/g, '');

  const openWhatsApp = () => {
    if (!phone) {
      alert('Телефон номер көрсөтүлгөн эмес');
      return;
    }

    window.open(`https://wa.me/${phone}`, '_blank');
  };

  const callPhone = () => {
    if (!phone) {
      alert('Телефон номер көрсөтүлгөн эмес');
      return;
    }

    window.location.href = `tel:+${phone}`;
  };

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <BackButton onClick={() => navigate(-1)}>← Артка</BackButton>

          <Content>
            <ImageSection>
              {isImage ? (
                <img src={listing.image} alt={listing.title} />
              ) : (
                listing.image
              )}
            </ImageSection>

            <InfoSection>
              <Category>{listing.category}</Category>

              <Title>{listing.title}</Title>

              <Price>{listing.price.toLocaleString()} сом</Price>

              <Village>📍 {listing.village}</Village>

              {listing.phone && <Phone>📞 {listing.phone}</Phone>}

              <Description>
                {listing.description ||
                  'Бул жарыя боюнча толук маалымат алуу үчүн сатуучу менен байланышыңыз.'}
              </Description>

              <Buttons>
                <PrimaryButton onClick={openWhatsApp}>WhatsApp</PrimaryButton>
                <SecondaryButton onClick={callPhone}>Чалуу</SecondaryButton>
              </Buttons>
            </InfoSection>
          </Content>
        </Wrapper>
      </Container>
    </>
  );
};

export default ListingDetailsPage;

const Wrapper = styled.div`
  padding: 40px 0 70px;

  @media (max-width: 768px) {
    padding: 25px 0 50px;
  }
`;

const BackButton = styled.button`
  border: none;
  background: transparent;
  color: #2e7d32;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 25px;
  cursor: pointer;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const ImageSection = styled.div`
  height: 500px;
  background: #eef7ee;
  border-radius: 30px;
  overflow: hidden;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 180px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 768px) {
    height: 360px;
    font-size: 130px;
    border-radius: 22px;
  }

  @media (max-width: 480px) {
    height: 260px;
    font-size: 90px;
  }
`;

const InfoSection = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 34px;

  @media (max-width: 480px) {
    padding: 24px;
  }
`;

const Category = styled.span`
  color: #2e7d32;
  font-weight: 800;
`;

const Title = styled.h1`
  margin-top: 10px;
  font-size: 42px;
  line-height: 1.15;

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
  }
`;

const Price = styled.h2`
  margin-top: 20px;
  color: #2e7d32;
  font-size: 32px;

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Village = styled.p`
  margin-top: 20px;
  color: #374151;
`;

const Phone = styled.p`
  margin-top: 12px;
  color: #374151;
`;

const Description = styled.p`
  margin-top: 25px;
  line-height: 1.8;
  color: #6b7280;
`;

const Buttons = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 30px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  border: none;
  background: #2e7d32;
  color: white;
  padding: 14px 24px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
`;

const SecondaryButton = styled.button`
  border: 1px solid #2e7d32;
  background: white;
  color: #2e7d32;
  padding: 14px 24px;
  border-radius: 12px;
  font-weight: 800;
  cursor: pointer;
`;