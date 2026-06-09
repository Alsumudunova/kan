import styled from 'styled-components';
import { categories } from '../../shared/constants/categories';

const icons = [
  '🐄',
  '🐑',
  '🌾',
  '🚜',
  '🌱',
  '🛠️',
  '🐎',
  '🌽',
];

const CategoryGrid = () => {
  return (
    <Section>
      <Title>Категориялар</Title>

      <Grid>
        {categories.map((category, index) => (
          <Card key={category.id}>
            <Icon>
              {icons[index % icons.length]}
            </Icon>

            <Name>{category.title}</Name>

            <Count>
              Жарыяларды көрүү →
            </Count>
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default CategoryGrid;

const Section = styled.section`
  padding: 70px 0;

  @media (max-width: 768px) {
    padding: 50px 0;
  }
`;

const Title = styled.h2`
  font-size: 36px;
  margin-bottom: 28px;

  @media (max-width: 768px) {
    font-size: 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 24px;

  padding: 28px;

  cursor: pointer;

  transition: all 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: #2e7d32;
    box-shadow: 0 15px 35px rgba(46, 125, 50, 0.12);
  }

  @media (max-width: 480px) {
    padding: 22px;
  }
`;

const Icon = styled.div`
  width: 62px;
  height: 62px;

  background: #eef7ee;
  border-radius: 18px;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 30px;

  margin-bottom: 18px;
`;

const Name = styled.h3`
  font-size: 20px;
  color: #111827;
  margin-bottom: 10px;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const Count = styled.p`
  color: #2e7d32;
  font-size: 14px;
  font-weight: 700;
`;