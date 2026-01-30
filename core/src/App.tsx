import React, { useMemo } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import Header from "./components/Header";
import Container from "./components/Container";

const Home = React.lazy(() => import("home/Home"));
const Search = React.lazy(() => import("search/Search"));

export default function App() {
  const menu = {
    "/": "Home",
    "/search": "Search"
  };

  return (
    <BrowserRouter>
      <Header menuItems={menu} />
      <Container>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
