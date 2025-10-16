"use client";

import React, { useState } from "react";
import "./BreadcrumbFilter.css";
import { FaCheck } from "react-icons/fa6";


const BreadcrumbFilter = ({toggleFilter}) => {

  const [isFilterVisible, setIsFilterVisible] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Recommended");

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);
  
  const itemCount = 3425;
  const categories = [
    "Recommended",
    "popular",
    "Newest Arrivals",
    "Price: Low to High",
    "Price: High to Low",
  ];

  const toggleFilterBtn = () => {
    setIsFilterVisible((prev) => !prev)
    toggleFilter()
  };

  const handleSelect = (category, e) => {
    e.stopPropagation();
    setSelectedSort(category);
    setIsDropdownOpen(false);
  };

  return (
    <div className="breadcrumb-filter-container">
      <div className="left-section">
        <div className="item-count">{itemCount} ITEMS</div>
        <div className="filter-toggle" onClick={toggleFilterBtn}>
          <span className="arrow">{isFilterVisible ? "<" : ">"}</span>
          <span className="toggle-text">
            {isFilterVisible ? "HIDE FILTER" : "SHOW FILTER"}
          </span>
        </div>
      </div>

      <div className="sort-section">
        <div className="dropdown" onClick={toggleDropdown}>
          <div className="dropdown-text">
            {selectedSort.toUpperCase()}
            <span className="arrow-down">&#9660;</span>
          </div>

          {isDropdownOpen && (
            <ul className="dropdown-menu">
              {categories.map((category) => (
                <li
                  key={category}
                  onClick={(e) => handleSelect(category, e)}
                  className={`dropdown-item ${
                    selectedSort === category ? "active" : ""
                  }`}
                >
                  {
                    selectedSort === category ? 
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <FaCheck />
                          {category.toUpperCase()}
                        </div>

                        : category.toUpperCase()

                    
                  }
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbFilter;
