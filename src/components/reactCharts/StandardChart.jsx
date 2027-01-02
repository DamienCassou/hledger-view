/**
 */
"use client";

import { useRouter, usePathname } from "next/navigation";
import "./standard_chart.css";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ReferenceLine,
} from "recharts";

const StandardChart = ({ name, data, showLabel = false, accountName = "" }) => {
  let XName;
  let YName;
  let title;

  const router = useRouter();
  const pathname = usePathname();

  switch (name) {
    case "monthlyTotal":
      XName = "periodStart";
      YName = "amount";
      title = `Bilan mensuel: ${accountName} `;
      break;
    default:
      console.warn(`StandardChart: nom de chart inconnu "${name}"`);
      return null; // ou un message visible
  }

  // Fonction pour afficher les tooltips labels au-dessus des points
  const renderCustomLabel = (props) => {
    const { x, y, value } = props;

    // Calcule la largeur du texte (approximation)
    const textWidth = value.toString().length * 8; // ~8px par caractère (ajuste selon ta police)
    const padding = 5; // Padding horizontal et vertical

    return (
      <g>
        {/* Fond blanc avec padding */}
        <rect
          x={x - textWidth / 2 - padding} // Centre horizontalement avec padding
          y={y - 35} // Décalage vertical pour placer le rectangle au-dessus
          width={textWidth + 2 * padding} // Largeur = texte + padding gauche/droite
          height={20 + 2 * padding} // Hauteur = texte + padding haut/bas
          fill="white"
          rx={3}
          ry={3}
          stroke="#ccc"
          strokeWidth={1}
        />
        {/* Texte du label */}
        <text
          x={x}
          y={y}
          dy={-10} // Décalage vertical pour le texte
          fill="#000"
          fontSize={12}
          textAnchor="middle"
        >
          {value}
        </text>
      </g>
    );
  };

  return (
    <>
      <div className="global-modal-div">
        <div className="modal-container-charts">
          {/* Zone centrale défilable (scroll) où s'affichent le titre et les graphiques */}
          <div className="modal-body-charts">
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              {/* Titre dynamique du graphique (ex: "Bilan mensuel: Banque") */}
              <h2>{title}</h2>

              {/* --- 1er GRAPHIQUE : LA COURBE --- */}
              <LineChart
                width={1200}
                height={300}
                data={data} // Les données financières envoyées au composant
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }} // Marges intérieures du graphique
              >
                {/* Grille en pointillés en arrière-plan */}
                <CartesianGrid strokeDasharray="3 3" />

                {/* Axe horizontal (les dates), décalé des bords pour ne pas toucher l'axe vertical */}
                <XAxis
                  dataKey={XName}
                  padding={{ left: 30, right: 30 }}
                  tickMargin={10}
                />

                {/* Axe vertical (les montants) */}
                <YAxis />

                {/* Infobulle qui apparaît quand on passe la souris sur un point */}
                <Tooltip />

                {/* Légende en bas du graphique */}
                <Legend />

                {/* La ligne tracée : lisse (monotone), violette, avec les étiquettes de valeurs si showLabel est vrai */}
                <Line
                  type="monotone"
                  dataKey={YName}
                  stroke="#8884d8"
                  label={showLabel ? renderCustomLabel : null}
                />

                {/* Ligne de repère horizontale bleue au niveau zéro (0 €) */}
                <ReferenceLine
                  y={0}
                  stroke="#0055A4"
                  strokeDasharray="3 3"
                  label={{ value: "", fill: "#0055A4", fontSize: 12 }}
                />
              </LineChart>

              {/* --- 2e GRAPHIQUE : L'HISTOGRAMME (BARRES) --- */}
              <BarChart
                width={1200}
                height={300}
                data={data}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                {/* Grille en pointillés */}
                <CartesianGrid strokeDasharray="3 3" />

                {/* Axe horizontal (dates) */}
                <XAxis dataKey={XName} />

                {/* Axe vertical (montants) */}
                <YAxis />

                {/* Infobulle au survol */}
                <Tooltip />

                {/* Légende */}
                <Legend />

                {/* Les barres vertes avec la valeur affichée au sommet si showLabel est vrai */}
                <Bar
                  dataKey={YName}
                  fill="#82ca9d"
                  label={
                    showLabel
                      ? { position: "top", fill: "#000", fontSize: 12 }
                      : null
                  }
                />
              </BarChart>
            </div>
          </div>

          <div className="modal-footer-charts">
            <button
              className="action-buttons"
              onClick={() => router.push(pathname)}
            >
              Retour
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default StandardChart;
