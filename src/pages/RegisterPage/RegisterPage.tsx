import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  FaUser,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from 'react-icons/fa';

import Header from '../../widgets/Header/Header';
import { registerUser } from '../../features/auth/auth.service';

type SavedUser = {
  fullName: string;
  phone: string;
  password: string;
};

const RegisterPage = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = () => {
    if (!fullName.trim() || !phone.trim() || !password.trim()) {
      alert('Сураныч, бардык талааларды толтуруңуз!');
      return;
    }

    const users: SavedUser[] = JSON.parse(
      localStorage.getItem('kan_users') || '[]'
    );

    const exists = users.some((user) => user.phone === phone);

    if (exists) {
      alert('Бул телефон номер менен аккаунт мурун катталган');
      return;
    }

    registerUser({
      fullName,
      phone,
      password,
    });

    alert('Катталуу ийгиликтүү аяктады');
    navigate('/login');
  };

  return (
    <>
      <Header />

      <Wrapper>
        <Card>
          <Logo>KAN KG</Logo>

          <Title>Катталуу</Title>

          <Subtitle>
            Жарыя кошуу үчүн аккаунт түзүңүз
          </Subtitle>

          <InputWrapper>
            <InputIcon>
              <FaUser />
            </InputIcon>

            <Input
              placeholder="Аты-жөнү"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </InputWrapper>

          <InputWrapper>
            <InputIcon>
              <FaPhone />
            </InputIcon>

            <Input
              placeholder="+996 700 000 000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </InputWrapper>

          <InputWrapper>
            <InputIcon>
              <FaLock />
            </InputIcon>

            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Сыр сөз"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <PasswordButton
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </PasswordButton>
          </InputWrapper>

          <Button type="button" onClick={handleRegister}>
            Катталуу
          </Button>

          <LoginText>Аккаунтуңуз барбы?</LoginText>

          <LoginButton type="button" onClick={() => navigate('/login')}>
            Кирүү
          </LoginButton>
        </Card>
      </Wrapper>
    </>
  );
};

export default RegisterPage;

const Wrapper = styled.div`
  min-height: calc(100vh - 80px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
`;

const Card = styled.div`
  width: 100%;
  max-width: 460px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 36px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);

  @media (max-width: 480px) {
    padding: 24px;
  }
`;

const Logo = styled.h2`
  color: #2e7d32;
  text-align: center;
  margin-bottom: 10px;
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 10px;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #6b7280;
  margin-bottom: 25px;
`;

const InputWrapper = styled.div`
  position: relative;
  margin-bottom: 16px;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
`;

const Input = styled.input`
  width: 100%;
  height: 56px;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
  padding-left: 48px;
  padding-right: 50px;
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: #2e7d32;
  }
`;

const PasswordButton = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: transparent;
  color: #6b7280;
  cursor: pointer;
`;

const Button = styled.button`
  width: 100%;
  height: 56px;
  border: none;
  border-radius: 14px;
  background: #2e7d32;
  color: white;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  margin-top: 8px;

  &:hover {
    background: #256b29;
  }
`;

const LoginText = styled.p`
  text-align: center;
  margin-top: 20px;
  color: #6b7280;
`;

const LoginButton = styled.button`
  width: 100%;
  height: 54px;
  margin-top: 12px;
  border: 1px solid #2e7d32;
  border-radius: 14px;
  background: white;
  color: #2e7d32;
  font-weight: 800;
  cursor: pointer;
`;