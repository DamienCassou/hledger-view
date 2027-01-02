"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
//import { SVGIcons } from "../SVG_icons";

import "./sidebar.css";

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="sidebar-container">
      {/* Section Navigation Opérations*/}
      <div className="sidebar-section">
        {<h3>Mes Comptes</h3>}
        <ul>
          <li>
            <Link
              href="/balance"
              className={`sidebar-anchor ${pathname === "/balance" ? "active" : ""}`}
            >
              Solde
            </Link>
          </li>
          <li>
            <Link
              href="/monthly_total"
              className={`sidebar-anchor ${pathname === "/monthly_total" ? "active" : ""}`}
            >
              Total mensuel
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
