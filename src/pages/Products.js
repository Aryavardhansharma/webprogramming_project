import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products, { categories } from "../data/products";
import "../styles/Products.css";

const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "reviews", label: "Most Reviewed" },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState(searchParams.get("search") || "");

  // Sync search param from URL (e.g. navbar search)
  useEffect(() => {
    const q = searchParams.get("search");
    if (q) setSearch(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case "price-asc": return list.sort((a, b) => a.price - b.price);
      case "price-desc": return list.sort((a, b) => b.price - a.price);
      case "rating": return list.sort((a, b) => b.rating - a.rating);
      case "reviews": return list.sort((a, b) => b.reviews - a.reviews);
      default: return list;
    }
  }, [category, sort, search]);

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    setSearch("");
    setSearchParams({});
  };

  return (
    <main className="products-page">
      <div className="products-page__hero">
        <h1>All Products</h1>
        <p>Browse our curated collection of premium tech.</p>
      </div>

      <div className="products-page__toolbar">
        <div className="products-page__categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-pill ${category === cat ? "cat-pill--active" : ""}`}
              onClick={() => handleCategoryClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="products-page__controls">
          <input
            className="products-page__search"
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSearchParams(e.target.value ? { search: e.target.value } : {});
            }}
          />
          <select
            className="products-page__sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="products-page__count">
        {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
      </div>

      {filtered.length > 0 ? (
        <div className="products-page__grid">
          <div className="products-grid products-grid--wide">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : (
        <div className="products-page__empty">
          <span>🔍</span>
          <h3>No products found</h3>
          <p>Try adjusting your search or category filter.</p>
          <button className="btn btn--primary" onClick={() => { setSearch(""); setCategory("All"); setSearchParams({}); }}>
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
};

export default Products;
