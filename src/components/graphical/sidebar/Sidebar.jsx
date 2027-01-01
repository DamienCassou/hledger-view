"use client";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateActiveSection } from "../../../slices/AccountsSlice";
//import { SVGIcons } from "../SVG_icons";

import "./sidebar.css";

const Sidebar = () => {
  /**
   * @activeSection {string} "operatione", "descriptions"...
   *
   */
  const dispatch = useDispatch();
  const activeSection = "navigation";

  return (
    <aside className="sidebar-container">
      {/* Section Navigation Opérations*/}
      <div className="sidebar-section">
        {<h3>NAVIGATION</h3>}
        <ul>
          <li>
            <button
              className={`sidebar-button ${activeSection.action === "accountsBalance" ? "active" : ""}`}
              onClick={() =>
                dispatch(
                  updateActiveSection({
                    action: "accountsBalance",
                    label: "Soldes",
                  }),
                )
              }
            >
              <span className="button-icon">💳</span>
              <span className="button-text">Soldes</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
