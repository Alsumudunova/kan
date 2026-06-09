import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import styled from 'styled-components';

import Header from '../../widgets/Header/Header';
import { Container } from '../../shared/ui/Container/Container';
import { categories } from '../../shared/constants/categories';
import { villages } from '../../shared/constants/villages';

type User = {
  fullName: string;
  phone: string;
  password: string;
};

const AddListingPage = () => {
  const navigate = useNavigate();

  const [image, setImage] = useState<File | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [form, setForm] = useState({
    title: '',
    category: '',
    village: '',
    price: '',
    phone: '',
    description: '',
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('current_user');

    if (!savedUser) {
      alert('Жарыя кошуу үчүн алгач кириңиз');
      navigate('/login');
      return;
    }

    const parsedUser: User = JSON.parse(savedUser);
    setCurrentUser(parsedUser);

    setForm((prev) => ({
      ...prev,
      phone: parsedUser.phone,
    }));
  }, [navigate]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!currentUser) {
      alert('Жарыя кошуу үчүн алгач кириңиз');
      navigate('/login');
      return;
    }

    if (
      !form.title.trim() ||
      !form.category ||
      !form.village ||
      !form.price.trim() ||
      !form.phone.trim()
    ) {
      alert('Сураныч, негизги талааларды толтуруңуз!');
      return;
    }

    const saveListing = (imageUrl: string) => {
      const newListing = {
        id: Date.now(),
        title: form.title,
        category: form.category,
        village: form.village,
        price: Number(form.price),
        phone: currentUser.phone,
        description: form.description,
        image: imageUrl,
      };

      const oldListings = JSON.parse(
        localStorage.getItem('kan_listings') || '[]'
      );

      localStorage.setItem(
        'kan_listings',
        JSON.stringify([newListing, ...oldListings])
      );

      alert('Жарыя ийгиликтүү кошулду!');
      navigate('/');
    };

    if (image) {
      const reader = new FileReader();

      reader.onloadend = () => {
        saveListing(reader.result as string);
      };

      reader.readAsDataURL(image);
    } else {
      saveListing('📷');
    }
  };

  return (
    <>
      <Header />

      <Container>
        <Wrapper>
          <Top>
            <Title>Жаңы жарыя кошуу</Title>
            <Subtitle>
              Товарыңыз же кызматыңыз тууралуу маалыматты толтуруңуз.
            </Subtitle>
          </Top>

          <Form>
            <Field>
              <Label>Жарыянын аталышы</Label>
              <Input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Мисалы: Сүттүү уй сатылат"
              />
            </Field>

            <Field>
              <Label>Категория</Label>
              <Select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Категория тандаңыз</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.title}>
                    {category.title}
                  </option>
                ))}
              </Select>
            </Field>

            <Field>
              <Label>Айыл</Label>
              <Select
                name="village"
                value={form.village}
                onChange={handleChange}
              >
                <option value="">Айыл тандаңыз</option>
                {villages.map((village) => (
                  <option key={village} value={village}>
                    {village}
                  </option>
                ))}
              </Select>
            </Field>

            <Field>
              <Label>Баасы</Label>
              <Input
                name="price"
                value={form.price}
                onChange={handleChange}
                type="number"
                placeholder="85000"
              />
            </Field>

            <Field>
              <Label>Телефон номер</Label>
              <Input
                name="phone"
                value={form.phone}
                readOnly
                placeholder="+996 700 000 000"
              />
              <Hint>Телефон номер аккаунтуңуздан автоматтык алынат.</Hint>
            </Field>

            <Field>
              <Label>Сүрөт</Label>

              <UploadBox>
                <InputFile
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      setImage(e.target.files[0]);
                    }
                  }}
                />

                <UploadText>
                  Сүрөт тандаңыз
                </UploadText>
              </UploadBox>

              {image && (
                <Preview>
                  <img src={URL.createObjectURL(image)} alt="preview" />
                </Preview>
              )}
            </Field>

            <Field>
              <Label>Сүрөттөмө</Label>
              <Textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Жарыя тууралуу толук маалымат жазыңыз..."
              />
            </Field>

            <SubmitButton type="button" onClick={handleSubmit}>
              Жарыяны жарыялоо
            </SubmitButton>
          </Form>
        </Wrapper>
      </Container>
    </>
  );
};

export default AddListingPage;

const Wrapper = styled.div`
  padding: 50px 0 80px;
  max-width: 760px;

  @media (max-width: 768px) {
    padding: 35px 0 60px;
  }
`;

const Top = styled.div`
  margin-bottom: 30px;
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

const Subtitle = styled.p`
  margin-top: 10px;
  color: #6b7280;
  font-size: 17px;

  @media (max-width: 480px) {
    font-size: 15px;
  }
`;

const Form = styled.form`
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 32px;

  @media (max-width: 480px) {
    padding: 22px;
    border-radius: 22px;
  }
`;

const Field = styled.div`
  margin-bottom: 22px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 800;
  color: #111827;
`;

const Input = styled.input`
  width: 100%;
  height: 54px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 0 16px;
  font-size: 16px;
  outline: none;
  background: white;

  &:focus {
    border-color: #2e7d32;
  }

  &:read-only {
    background: #f9fafb;
    color: #6b7280;
  }
`;

const Hint = styled.p`
  margin-top: 7px;
  font-size: 13px;
  color: #6b7280;
`;

const InputFile = styled.input`
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
`;

const UploadBox = styled.div`
  position: relative;
  height: 56px;
  border: 1px dashed #2e7d32;
  border-radius: 14px;
  background: #eef7ee;

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;
`;

const UploadText = styled.span`
  color: #2e7d32;
  font-weight: 800;
`;

const Preview = styled.div`
  margin-top: 15px;

  img {
    width: 250px;
    height: 250px;
    object-fit: cover;
    border-radius: 16px;

    @media (max-width: 480px) {
      width: 100%;
      height: 220px;
    }
  }
`;

const Select = styled.select`
  width: 100%;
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

const Textarea = styled.textarea`
  width: 100%;
  min-height: 140px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding: 16px;
  font-size: 16px;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: #2e7d32;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 56px;
  border: none;
  border-radius: 14px;
  background: #2e7d32;
  color: white;
  font-size: 17px;
  font-weight: 800;
  cursor: pointer;

  &:hover {
    background: #256b29;
  }
`;