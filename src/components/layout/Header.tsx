import React from 'react';
import TopHeader from './TopHeader';
import MainHeader from './MainHeader';

const Header: React.FC = () => {
  return (
    <header>
      <TopHeader />
      <MainHeader />
    </header>
  );
};

export default Header;
