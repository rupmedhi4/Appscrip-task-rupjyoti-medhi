"use client";
import React, { useEffect, useState } from "react";
import FilterBar from "../FilterBar/FilterBar";
import BreadcrumbFilter from "../Breadcrumb/BreadcrumbFilter";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";

const ProductGrid = () => {
  const [showFilter, setShowFilter] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const toggleFilter = () => setShowFilter((prev) => !prev);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <BreadcrumbFilter toggleFilter={toggleFilter} />
      <div className={`product-grid-layout ${!showFilter ? "hide-filter" : ""}`}>
        {showFilter && (
          <div >
            <FilterBar />
          </div>
        )}

        <div className="products-section">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductGrid;
