import React from "react";
import type { HeaderPropsType } from "./Header";

const Nav = ({ viewCart, setViewCart }: HeaderPropsType) => {
  const button = (
    <button onClick={() => setViewCart(!viewCart)}>View Cart</button>
  );

  const content = <nav className="nav">{button}</nav>;

  return content;
};

export default Nav;
