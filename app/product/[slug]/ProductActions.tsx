"use client";

import { useMemo, useState } from "react";

export default function ProductActions({
  productName,
  priceCad,
}: {
  productName: string;
  priceCad: number;
}) {
  const sizes = useMemo(() => ["S", "M", "L", "XL"], []);
  const [selected, setSelected] = useState<string>("");
  const [showChart, setShowChart] = useState(false);

  return (
    <>
      <div style={{ marginTop: 16 }}>
        <div className="price">${priceCad} CAD</div>

        <div className="sizeHeader">
          <span>Select size</span>
          <button
            type="button"
            className="sizeChartBtn"
            onClick={() => setShowChart(true)}
          >
            Size chart
          </button>
        </div>

        <div className="sizeRow">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSelected(s)}
              className={`sizeBtn ${selected === s ? "active" : ""}`}
            >
              {s}
            </button>
          ))}
        </div>

        <button
          disabled={!selected}
          className="addBtn"
        >
          {selected ? "ADD TO CART" : "SELECT A SIZE"}
        </button>

        <div className="shipping">
          Ships from Canada • Worldwide delivery available
        </div>
      </div>

      {showChart && (
        <div className="modalOverlay" onClick={() => setShowChart(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Size Chart</h2>

            <table>
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest (in)</th>
                  <th>Length (in)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>36-38</td><td>27</td></tr>
                <tr><td>M</td><td>38-40</td><td>28</td></tr>
                <tr><td>L</td><td>40-42</td><td>29</td></tr>
                <tr><td>XL</td><td>42-44</td><td>30</td></tr>
              </tbody>
            </table>

            <button className="closeBtn" onClick={() => setShowChart(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
