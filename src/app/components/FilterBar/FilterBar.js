"use client"
import React, { useState } from "react";
import "./FilterBar.css";
import { MdOutlineKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";

const filterData = [
  { title: "IDEAL FOR", options: ["Men", "Women", "Baby & Kids"] },
  { title: "OCCASION", options: ["All", "Casual", "Formal"] },
  { title: "WORK", options: ["All", "Office", "Outdoor"] },
  { title: "FABRIC", options: ["All", "Cotton", "Leather", "Synthetic"] },
  { title: "SEGMENT", options: ["All", "Premium", "Standard"] },
  { title: "SUITABLE FOR", options: ["All", "Sports", "Daily Use"] },
  { title: "RAW MATERIALS", options: ["All", "Natural", "Synthetic"] }
];

export default function FilterBar() {
  const [openSectionTitle, setOpenSectionTitle] = useState("IDEAL FOR");
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSection = (title) => {
    setOpenSectionTitle(openSectionTitle === title ? null : title);
  };

  return (
    <>
      <button className="mobile-filter-btn" onClick={() => setMobileOpen(!mobileOpen)}>
        FILTER {mobileOpen ? "▲" : "▼"}
      </button>
      <aside className={`filter-bar ${mobileOpen ? "mobile-show" : ""}`}>
        <label className="customizable-checkbox">
          <input type="checkbox" /> CUSTOMIZABLE
        </label>

        {filterData.map((section, index) => {
          const isOpen = openSectionTitle === section.title;
          return (
            <div className={`filter-section ${isOpen ? 'open' : ''}`} key={index}>
              <h4 onClick={() => toggleSection(section.title)}>
                {section.title}
                <span className="toggle-icon">{isOpen ? <MdOutlineKeyboardArrowUp /> : <MdOutlineKeyboardArrowDown />}</span>
              </h4>
              <p className={!openSectionTitle && "current-filter-value"}>All</p>

              {isOpen && (
                <div className="filter-options">
                  <div className="unselectAll">
                    <span>unselect all</span>
                  </div>
                  {section.options.map((opt, i) => (
                    <label key={i}>
                      <input type="checkbox" /> {opt}
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </aside>
    </>
  );
}
