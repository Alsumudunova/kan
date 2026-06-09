import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  FaHome,
  FaThLarge,
  FaHeart,
  FaUser,
  FaPlusCircle,
  FaSignInAlt,
  FaUserPlus,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from 'react-icons/fa';

import { Container } from '../../shared/ui/Container/Container';

type User = {
  fullName: string;
  phone: string;
  password: string;
};

const Header = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const currentUser = localStorage.getItem('current_user');

    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const goTo = (path: string) => {
    navigate(path);
    setMenuOpen(false);
  };

  const handleAddListing = () => {
    if (!user) {
      alert('Жарыя кошуу үчүн алгач катталыңыз же кириңиз');
      goTo('/login');
      return;
    }

    goTo('/add-listing');
  };

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    setUser(null);
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <Wrapper>
      <Container>
        <Content>
          <Logo onClick={() => goTo('/')}>KAN KG</Logo>

          <DesktopNav>
            <NavLink onClick={() => goTo('/')}>
              <FaHome />
              <span>Башкы</span>
            </NavLink>

            <NavLink onClick={() => goTo('/')}>
              <FaThLarge />
              <span>Категориялар</span>
            </NavLink>

            <NavLink onClick={() => goTo('/favorites')}>
              <FaHeart />
              <span>Тандалгандар</span>
            </NavLink>

            {user && (
              <NavLink onClick={() => goTo('/profile')}>
                <FaUser />
                <span>Профиль</span>
              </NavLink>
            )}
          </DesktopNav>

          <DesktopActions>
            <AddButton onClick={handleAddListing}>
              <FaPlusCircle />
              <span>Жарыя кошуу</span>
            </AddButton>

            {user ? (
              <>
                <UserName>{user.fullName}</UserName>

                <LogoutButton onClick={handleLogout}>
                  <FaSignOutAlt />
                  <span>Чыгуу</span>
                </LogoutButton>
              </>
            ) : (
              <>
                <LoginButton onClick={() => goTo('/login')}>
                  <FaSignInAlt />
                  <span>Кирүү</span>
                </LoginButton>

                <RegisterButton onClick={() => goTo('/register')}>
                  <FaUserPlus />
                  <span>Катталуу</span>
                </RegisterButton>
              </>
            )}
          </DesktopActions>

          <BurgerButton onClick={() => setMenuOpen((prev) => !prev)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </BurgerButton>
        </Content>
      </Container>

      <Overlay $open={menuOpen} onClick={() => setMenuOpen(false)} />

      <MobileMenu $open={menuOpen}>
        <MobileTop>
          <MobileLogo>KAN KG</MobileLogo>

          <CloseButton onClick={() => setMenuOpen(false)}>
            <FaTimes />
          </CloseButton>
        </MobileTop>

        <MobileNavLink onClick={() => goTo('/')}>
          <FaHome />
          <span>Башкы</span>
        </MobileNavLink>

        <MobileNavLink onClick={() => goTo('/')}>
          <FaThLarge />
          <span>Категориялар</span>
        </MobileNavLink>

        <MobileNavLink onClick={() => goTo('/favorites')}>
          <FaHeart />
          <span>Тандалгандар</span>
        </MobileNavLink>

        <MobileNavLink onClick={handleAddListing}>
          <FaPlusCircle />
          <span>Жарыя кошуу</span>
        </MobileNavLink>

        {user && (
          <MobileNavLink onClick={() => goTo('/profile')}>
            <FaUser />
            <span>Профиль</span>
          </MobileNavLink>
        )}

        <Divider />

        {user ? (
          <>
            <MobileUser>{user.fullName}</MobileUser>

            <MobileDangerButton onClick={handleLogout}>
              <FaSignOutAlt />
              <span>Чыгуу</span>
            </MobileDangerButton>
          </>
        ) : (
          <>
            <MobileActionButton onClick={() => goTo('/login')}>
              <FaSignInAlt />
              <span>Кирүү</span>
            </MobileActionButton>

            <MobilePrimaryButton onClick={() => goTo('/register')}>
              <FaUserPlus />
              <span>Катталуу</span>
            </MobilePrimaryButton>
          </>
        )}
      </MobileMenu>
    </Wrapper>
  );
};

export default Header;

const Wrapper = styled.header`
  background: white;
  border-bottom: 1px solid #e5e7eb;
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Content = styled.div`
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Logo = styled.h1`
  color: #2e7d32;
  font-size: 28px;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 22px;

  @media (max-width: 1050px) {
    display: none;
  }
`;

const NavLink = styled.button`
  border: none;
  background: transparent;
  color: #1f2937;

  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  transition: 0.2s;

  &:hover {
    color: #2e7d32;
    transform: translateY(-1px);
  }

  svg {
    font-size: 17px;
  }
`;

const DesktopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 1050px) {
    display: none;
  }
`;

const AddButton = styled.button`
  border: none;
  background: #2e7d32;
  color: white;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;
  border-radius: 12px;

  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background: #256b29;
    transform: translateY(-1px);
  }
`;

const LoginButton = styled.button`
  border: 1px solid #2e7d32;
  background: white;
  color: #2e7d32;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;
  border-radius: 12px;

  font-weight: 700;
  cursor: pointer;
`;

const RegisterButton = styled.button`
  border: none;
  background: #16a34a;
  color: white;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;
  border-radius: 12px;

  font-weight: 700;
  cursor: pointer;
`;

const LogoutButton = styled.button`
  border: none;
  background: #ef4444;
  color: white;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 12px 18px;
  border-radius: 12px;

  font-weight: 700;
  cursor: pointer;
`;

const UserName = styled.span`
  color: #2e7d32;
  font-weight: 700;
  max-width: 120px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

const BurgerButton = styled.button`
  display: none;
  border: none;
  background: #eef7ee;
  color: #2e7d32;

  width: 46px;
  height: 46px;
  border-radius: 14px;

  align-items: center;
  justify-content: center;

  font-size: 22px;
  cursor: pointer;

  @media (max-width: 1050px) {
    display: flex;
  }
`;

const Overlay = styled.div<{ $open: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: 0.25s ease;
  z-index: 101;
`;

const MobileMenu = styled.aside<{ $open: boolean }>`
  position: fixed;
  top: 0;
  right: 0;

  width: min(360px, 86vw);
  height: 100vh;

  background: white;
  padding: 22px;

  transform: translateX(${({ $open }) => ($open ? '0' : '100%')});
  transition: transform 0.3s ease;

  z-index: 102;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.15);
`;

const MobileTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 26px;
`;

const MobileLogo = styled.h2`
  color: #2e7d32;
`;

const CloseButton = styled.button`
  border: none;
  background: #eef7ee;
  color: #2e7d32;

  width: 42px;
  height: 42px;
  border-radius: 12px;

  font-size: 20px;
`;

const MobileNavLink = styled.button`
  width: 100%;
  border: none;
  background: transparent;

  display: flex;
  align-items: center;
  gap: 12px;

  padding: 15px 0;

  color: #1f2937;
  font-size: 17px;
  font-weight: 700;
  text-align: left;

  svg {
    color: #2e7d32;
    font-size: 19px;
  }
`;

const Divider = styled.div`
  height: 1px;
  background: #e5e7eb;
  margin: 18px 0;
`;

const MobileUser = styled.div`
  padding: 12px 14px;
  background: #eef7ee;
  color: #2e7d32;
  border-radius: 14px;

  font-weight: 800;
  margin-bottom: 12px;
`;

const MobileActionButton = styled.button`
  width: 100%;
  border: 1px solid #2e7d32;
  background: white;
  color: #2e7d32;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 14px;
  border-radius: 14px;

  font-weight: 800;
  margin-bottom: 10px;
`;

const MobilePrimaryButton = styled.button`
  width: 100%;
  border: none;
  background: #2e7d32;
  color: white;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 14px;
  border-radius: 14px;

  font-weight: 800;
`;

const MobileDangerButton = styled.button`
  width: 100%;
  border: none;
  background: #ef4444;
  color: white;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  padding: 14px;
  border-radius: 14px;

  font-weight: 800;
`;