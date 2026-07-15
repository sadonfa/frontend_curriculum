import React from "react";
import { NavLink } from "react-router";
// import "./layout.css";

export const Header = () => {
  return (
    <header className="header">
      <div className="header__logo">
        <h1 className="logo__name">Gerlin Gonzalez</h1>
      </div>
      <nav className="header__menu">
        <ul className="menu__list">
          <li className="menu__item">
            <NavLink
              to="/inicio"
              className={({ isActive }) => (isActive ? "activo" : "menu__link")}
            >
              Home
            </NavLink>
          </li>
          <li className="menu__item">
            <NavLink
              to="/sobre-mi"
              className={({ isActive }) => (isActive ? "activo" : "menu__link")}
            >
              Sobre Mi
            </NavLink>
          </li>
          <li className="menu__item">
            <NavLink
              to="/curriculum"
              className={({ isActive }) => (isActive ? "activo" : "menu__link")}
            >
              Curriculum
            </NavLink>
          </li>
          <li className="menu__item">
            <NavLink
              to="/portafolio"
              className={({ isActive }) => (isActive ? "activo" : "menu__link")}
            >
              Portafolio
            </NavLink>
          </li>

          <li className="menu__item">
            <NavLink
              to="/contactos"
              className={({ isActive }) => (isActive ? "activo" : "menu__link")}
            >
              Contactos
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};
