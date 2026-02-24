import React from 'react';
import Header from './components/Head';
import Nav from './components/Nav';
import Main from './components/Main';
import Sidebar from './components/Sidebar';
import Footer from './components/Foot';

const App = () => {
  const navItems = [
    { label: "Домой", href: "#" },
    { label: "Компоненты", href: "#components" },
    { label: "Контакты", href: "#contacts" }
  ];

  const sidebarLinks = [
    { label: "Документация", href: "#docs" },
    { label: "Быстрый старт", href: "#start" },
    { label: "О проекте", href: "#about" }
  ];

  return (
    <>
      <Header version="v1.0" subtitle="Макет страницы на React (JSX)" />
      <Nav items={navItems} />
      <div className="layout">
        <Main />
        <Sidebar sections={sidebarLinks} />
      </div>
      <Footer />
    </>
  );
};

export default App;