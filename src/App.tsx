import React, { useState, useEffect, useRef, type FC } from "react";
import Chart, { type ChartData, type ChartOptions } from "chart.js/auto";
import "./App.css"; // Import the CSS file

// =============================================================================
// 1. DATA AND TYPE DEFINITIONS
// =============================================================================

// Navigatsiya uchun bo'lim identifikatorlari
type SectionId =
  | "titul"
  | "kirish"
  | "asoslar"
  | "misol"
  | "qollanish"
  | "xulosa";

// Hisoblash natijalari turi
interface LeontyevResult {
  y1: number;
  y2: number;
  x1: number;
  x2: number;
}

// B = (E - A)^-1 matritsasi (Invers Matritsa)
const INVERSE_MATRIX_B: [[number, number], [number, number]] = [
  [1.5, 0.4 / 0.6],
  [0.5, 0.8 / 0.6],
];

// Ranglar va uslublar
const COLORS = {
  TEAL_PRIMARY: "#0f766e",
  TEAL_SECONDARY: "rgba(13, 148, 136, 0.7)",
  SKY_SECONDARY: "rgba(14, 165, 233, 0.5)",
};

// =============================================================================
// 2. TITLE PAGE COMPONENT
// =============================================================================

const TitlePage: FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="title-page">
      <div className="title-content title-animate">
        <h1 className="title-main">Welcome</h1>
        <h2 className="title-subtitle ppp">
          TUIT - AKTSIMF 151-25 <br /> Asadullo Patxullayev
        </h2>
        <h4 className="title-subtitle ppp">
          Iqtisodiy masalalarni yechishning ba'zi metodlari. Leontev modeli.
        </h4>
        <p className="title-description">
          Wassily Leontyevning kirish-sotish modeli orqali iqtisodiyotdagi
          tarmoqlararo bog'liqlikni o'rganing. Interaktiv vizualizatsiyalar va
          hisob-kitoblar yordamida murakkab iqtisodiy jarayonlarni
          tushunishingizni osonlashtiring.
        </p>

        <button onClick={onStart} className="start-button">
          Tahlilni Boshlash
        </button>

        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <h3 className="feature-title">Interaktiv Hisob-kitoblar</h3>
            <p className="feature-text">
              Real vaqt rejimida parametrlarni o'zgartiring va natijalarni
              kuzating
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📈</div>
            <h3 className="feature-title">Vizual Diagrammalar</h3>
            <p className="feature-text">
              Ma'lumotlarni aniq va tushunarli grafiklar shaklida ko'ring
            </p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h3 className="feature-title">Chuqur Tahlil</h3>
            <p className="feature-text">
              Iqtisodiy bog'liqliklarning chuqurroq mohiyatini o'rganing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 3. CHART COMPONENT
// =============================================================================

interface ChartProps {
  data: LeontyevResult;
}

const ChartComponent: FC<ChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chartData: ChartData<"bar"> = {
      labels: ["Sanoat", "Q/X"],
      datasets: [
        {
          label: "Yakuniy Talab (Y)",
          data: [data.y1, data.y2],
          backgroundColor: COLORS.SKY_SECONDARY,
          borderColor: "rgba(14, 165, 233, 1)",
          borderWidth: 1,
        },
        {
          label: "Yalpi Mahsulot (X)",
          data: [data.x1, data.x2],
          backgroundColor: COLORS.TEAL_SECONDARY,
          borderColor: COLORS.TEAL_PRIMARY,
          borderWidth: 1,
        },
      ],
    };

    const chartOptions: ChartOptions<"bar"> = {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Mahsulot Hajmi",
          },
        },
      },
      plugins: {
        tooltip: {
          mode: "index",
          intersect: false,
        },
        title: {
          display: true,
          text: "Talab va Mahsulot Balansi",
        },
      },
    };

    if (chartInstance.current) {
      chartInstance.current.data = chartData;
      chartInstance.current.update();
    } else {
      chartInstance.current = new Chart(chartRef.current, {
        type: "bar",
        data: chartData,
        options: chartOptions,
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [data]);

  return (
    <div className="chart-canvas-container">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

// =============================================================================
// 4. INTERACTIVE CALCULATOR COMPONENT
// =============================================================================

const InteractiveCalculator: FC = () => {
  const [yInputs, setYInputs] = useState({ y1: 100, y2: 50 });
  const [results, setResults] = useState<LeontyevResult>({
    y1: 100,
    y2: 50,
    x1: 175,
    x2: 100,
  });

  const calculateLeontief = () => {
    const y1 = yInputs.y1;
    const y2 = yInputs.y2;

    const b = INVERSE_MATRIX_B;
    const x1 = b[0][0] * y1 + b[0][1] * y2;
    const x2 = b[1][0] * y1 + b[1][1] * y2;

    setResults({
      y1: y1,
      y2: y2,
      x1: parseFloat(x1.toFixed(2)),
      x2: parseFloat(x2.toFixed(2)),
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    const numValue = parseFloat(value);
    setYInputs((prev) => ({
      ...prev,
      [id === "y1_input" ? "y1" : "y2"]: isNaN(numValue) ? 0 : numValue,
    }));
  };

  useEffect(() => {
    calculateLeontief();
  }, [yInputs]);

  return (
    <div className="calculator-space">
      <div className="content-card">
        <h2 className="content-title">Interaktiv Kalkulyator va Tahlil</h2>
        <p className="content-text">
          Yakuniy talab qiymatlarini o'zgartiring va uning iqtisodiyotning yalpi
          mahsulotiga qanday ta'sir qilishini ko'ring. Farq — bu **oraliq
          iste'mol** (boshqa tarmoqlarga ketgan xom-ashyo).
        </p>
      </div>

      <div className="grid-2-col">
        <div className="control-panel">
          <h3 className="panel-title">Boshqaruv Paneli</h3>

          <div>
            <h4 className="section-title">Texnologik Matritsa ($A$)</h4>
            <p className="section-subtitle">
              Bu qiymatlar o'zgarmas (model farazi).
            </p>
            <div className="matrix-container">
              <pre className="matrix-label">A = </pre>
              <pre className="matrix-values">[ 0.2 0.4 ] [ 0.3 0.1 ]</pre>
            </div>
          </div>

          <div>
            <h4 className="section-title">Yakuniy Talabni Kiriting ($Y$)</h4>
            <div className="input-group">
              <div>
                <label htmlFor="y1_input" className="input-label">
                  Sanoat Talabi (Y₁)
                </label>
                <input
                  type="number"
                  id="y1_input"
                  value={yInputs.y1}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="y2_input" className="input-label">
                  Q/X Talabi (Y₂)
                </label>
                <input
                  type="number"
                  id="y2_input"
                  value={yInputs.y2}
                  onChange={handleInputChange}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          <button onClick={calculateLeontief} className="calculate-button">
            Natijani Yangilash
          </button>

          <div>
            <h4 className="section-title">
              Natija: Zarur Yalpi Mahsulot ($X$)
            </h4>
            <div className="results-container">
              <div className="result-item">
                <span className="result-label">Sanoat (X₁):</span>
                <span className="result-value">{results.x1.toFixed(2)}</span>
              </div>
              <div className="result-item">
                <span className="result-label">Qishloq Xo'jaligi (X₂):</span>
                <span className="result-value">{results.x2.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-container">
          <h3 className="chart-title">Vizual Tahlil: Talab vs. Mahsulot</h3>
          <ChartComponent data={results} />
          <p className="chart-note">
            Diagramma yakuniy talab (och rang) va uni qondirish uchun zarur
            bo'lgan umumiy yalpi mahsulot (to'q rang) o'rtasidagi farqni
            ko'rsatadi.
          </p>
        </div>
      </div>
    </div>
  );
};

// =============================================================================
// 5. SECTION CONTENT
// =============================================================================

interface SectionProps {
  id: SectionId;
}

const SectionContent: FC<SectionProps> = ({ id }) => {
  switch (id) {
    case "titul":
      return <TitlePage onStart={() => {}} />;
    case "kirish":
      return (
        <div className="content-space">
          <div className="content-card">
            <h2 className="content-title">
              Model Nima Ish Qiladi? (Oddiy Tilda)
            </h2>
            <p className="content-text">
              Ushbu interaktiv sahifa Leontyev modelining qanday ishlashini
              tushunishga yordam beradi. Biz nazariyani ko'rib chiqamiz va eng
              muhimi, **Interaktiv Misol** bo'limida modelni "jonlantiramiz".
              Avvalo, modelning asosiy g'oyasini sodda misol orqali ko'rib
              chiqaylik.
            </p>
            <div className="highlight-box">
              <h3 className="highlight-title">Avtomobil Yig'ish O'yini</h3>
              <p className="highlight-text">
                Tasavvur qiling, siz 100 ta{" "}
                <strong style={{ color: "var(--teal-700)" }}>
                  Tayyor Avtomobil
                </strong>{" "}
                (bu - Yakuniy Talab) yig'moqchisiz. Lekin shina va po'lat kabi
                oraliq mahsulotlar ham o'z navbatida boshqa xom-ashyolarni talab
                qiladi.
                <br />
                <br />
                Leontyev Modeli sizga aytadi: faqat tayyor avtomobil uchun emas,
                balki butun ta'minot zanjirini hisobga olgan holda **UMUMIY**
                qancha mahsulot ishlab chiqarishingiz kerakligini hisoblash
                shart! Model aynan shu **bilvosita talabni** ham hisobga oladi.
              </p>
            </div>
          </div>

          <div className="content-card">
            <h2 className="content-title">Domino Effekti: Nega Bu Muhim?</h2>
            <p className="content-text">
              Iqtisodiyot — bu o'zaro bog'liq tarmoqlar zanjiri. Bir tarmoqdagi
              kichik o'zgarish butun tizim bo'ylab "domino effekti"ni keltirib
              chiqarishi mumkin.
            </p>
            <div className="flex-row">
              <div className="flex-item">
                <span className="flex-icon">🚗</span>
                <p className="flex-text">Avtomobilga Talab</p>
              </div>
              <span className="arrow">&rarr;</span>
              <span className="arrow-mobile">&darr;</span>
              <div className="flex-item">
                <span className="flex-icon">🏭</span>
                <p className="flex-text">Po'latga Talab</p>
              </div>
              <span className="arrow">&rarr;</span>
              <span className="arrow-mobile">&darr;</span>
              <div className="flex-item">
                <span className="flex-icon">⛏️</span>
                <p className="flex-text">Ko'mirga Talab</p>
              </div>
              <span className="arrow">&rarr;</span>
              <span className="arrow-mobile">&darr;</span>
              <div className="flex-item">
                <span className="flex-icon">⚡</span>
                <p className="flex-text">Elektrga Talab</p>
              </div>
            </div>
          </div>
        </div>
      );
    case "asoslar":
      return (
        <div className="content-space">
          <div className="content-card">
            <h2 className="content-title">Modelning Matematik Asosi</h2>
            <p className="content-text">
              Bu bo'limda modelning asosiy matematik tamoyillari va undan kelib
              chiqadigan muhim formulalar tushuntirilgan. Asosiy maqsad —
              berilgan **Yakuniy Talab ($Y$)**ni qondirish uchun qancha **Yalpi
              Mahsulot ($X$)** kerakligini topish.
            </p>
            <div
              className="text-center"
              style={{
                backgroundColor: "var(--slate-100)",
                padding: "1.5rem",
                borderRadius: "0.5rem",
              }}
            >
              <h3
                className="text-2xl font-semibold"
                style={{ color: "var(--slate-800)" }}
              >
                Yalpi Mahsulot = Oraliq Iste'mol + Yakuniy Talab
              </h3>
            </div>
          </div>

          <div className="grid-2-col">
            <div className="content-card">
              <h3
                className="text-xl font-semibold"
                style={{ color: "var(--teal-800)", marginBottom: "0.75rem" }}
              >
                Asosiy Tenglama: $X = AX + Y$
              </h3>
              <p className="mb-2">
                Bu tenglamani qayta yozish orqali yechim formulasini olamiz:
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>$A$</strong>: **Texnologik Matritsa** (Har bir tarmoq
                  1 birlik mahsulot ishlab chiqarish uchun boshqa tarmoqlardan
                  qancha xom-ashyo sarflashini ko'rsatadi).
                </li>
                <li>
                  <strong>$AX$</strong>: **Oraliq Iste'mol** (Tarmoqlararo
                  xarajatlar).
                </li>
              </ul>
            </div>
            <div className="content-card">
              <h3
                className="text-xl font-semibold"
                style={{ color: "var(--teal-800)", marginBottom: "0.75rem" }}
              >
                Yechim: $X = (E - A)^{-1} Y$
              </h3>
              <p className="mb-2">Yechim formulasi va uning kuchi:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>$(E - A)^{-1}$</strong>: **Leontyev Matritsasi**
                  (To'liq Xarajatlar Matritsasi).
                </li>
                <li
                  className="mt-2"
                  style={{ color: "var(--teal-700)", fontWeight: "500" }}
                >
                  Bu matritsa barcha **bilvosita (kaskadli) xarajatlarni** o'z
                  ichiga oladi va iqtisodiy talabni to'liq qondirish uchun zarur
                  bo'lgan umumiy ishlab chiqarishni aniqlaydi.
                </li>
              </ul>
            </div>
          </div>
        </div>
      );
    case "misol":
      return <InteractiveCalculator />;
    case "qollanish":
      return (
        <div className="content-space">
          <div className="content-card">
            <h2 className="content-title">
              Modelning Afzalliklari va Qo'llanilishi
            </h2>
            <p className="content-text">
              Leontyev modeli iqtisodiy rejalashtirish uchun kuchli amaliy
              vositadir. Uning yordamida iqtisodiyotning "ichki mexanikasi"ni
              tushunish mumkin.
            </p>
            <div className="grid-2-col">
              <div>
                <h3
                  className="text-xl font-semibold"
                  style={{ color: "var(--teal-800)", marginBottom: "0.75rem" }}
                >
                  Asosiy Afzalliklari
                </h3>
                <ul
                  className="list-disc list-outside space-y-2 pl-5"
                  style={{ color: "var(--slate-700)" }}
                >
                  <li>
                    <strong>Tizimli Tahlil:</strong> Iqtisodiyotni yaxlit,
                    o'zaro bog'liq tizim sifatida ko'radi.
                  </li>
                  <li>
                    <strong>Kaskadli Prognozlash:</strong> Talab o'zgarganda
                    qaysi tarmoqlarga eng katta yuk tushishini oldindan bashorat
                    qilish.
                  </li>
                  <li>
                    <strong>Investitsiya Siyosati:</strong> Davlat
                    investitsiyalarini yo'naltirishni asoslash.
                  </li>
                </ul>
              </div>
              <div>
                <h3
                  className="text-xl font-semibold"
                  style={{ color: "var(--teal-800)", marginBottom: "0.75rem" }}
                >
                  Amaliy Qo'llash Sohalari
                </h3>
                <div className="space-y-3">
                  <div className="feature-card">
                    <span className="feature-icon">📈</span>
                    <div>
                      <h4 className="font-medium">
                        Makroiqtisodiy Rejalashtirish
                      </h4>
                      <p className="text-sm">
                        Zarur mahsulot hajmlarini va resurslar yetarliligini
                        tekshirish.
                      </p>
                    </div>
                  </div>
                  <div className="feature-card">
                    <span className="feature-icon">🌍</span>
                    <div>
                      <h4 className="font-medium">Ekologik Tahlil</h4>
                      <p className="text-sm">
                        Ishlab chiqarishning atrof-muhitga ta'sirini (masalan,
                        CO₂ chiqindisini) hisoblash.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    case "xulosa":
      return (
        <div className="content-space">
          <div className="content-card">
            <h2 className="content-title">Xulosa va Kritik Cheklovlar</h2>
            <p className="content-text">
              Model iqtisodiy tahlil uchun beqiyos vositadir, ammo uni
              qo'llashda cheklovlarni bilish muhim.
            </p>
            <div className="grid-3-col">
              <div className="limitation-card limitation-red">
                <h3 className="limitation-title limitation-title-red">
                  Konstant Texnologiya
                </h3>
                <p className="highlight-text">
                  Model $A$ matritsasi o'zgarmas deb faraz qiladi. Bu
                  **innovatsiyalar** va texnologik o'zgarishlarni hisobga
                  olmaydi.
                </p>
              </div>
              <div className="limitation-card limitation-yellow">
                <h3 className="limitation-title limitation-title-yellow">
                  Narxlar Omili
                </h3>
                <p className="highlight-text">
                  Asosiy model **bozor narxlarining o'zgaruvchanligini** to'liq
                  aks ettirmaydi.
                </p>
              </div>
              <div className="limitation-card limitation-blue">
                <h3 className="limitation-title limitation-title-blue">
                  Agregatsiya Muammosi
                </h3>
                <p className="highlight-text">
                  Tarmoqlar juda umumlashtirilgan bo'lishi mumkin, bu esa
                  natijalarni noaniq qilishi mumkin.
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    default:
      return null;
  }
};

// =============================================================================
// 6. MAIN APP COMPONENT
// =============================================================================

const App: FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>("titul");

  const navItems: { id: SectionId; title: string }[] = [
    { id: "kirish", title: "Kirish" },
    { id: "asoslar", title: "Model Asoslari" },
    { id: "misol", title: "Interaktiv Misol" },
    { id: "qollanish", title: "Qo'llanilishi" },
    { id: "xulosa", title: "Xulosa" },
  ];

  const handleStart = () => {
    setActiveSection("kirish");
  };

  return (
    <div className="app-container">
      {activeSection === "titul" ? (
        <TitlePage onStart={handleStart} />
      ) : (
        <>
          <header className="header">
            <nav className="nav-container">
              <h1 className="nav-title">Leontyev Modeli Tahlili</h1>
              <div className="nav-buttons-container">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`
                                            nav-button
                                            ${
                                              activeSection === item.id
                                                ? "nav-button-active"
                                                : "nav-button-inactive"
                                            }
                                        `}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </nav>
          </header>

          <main className="main-container">
            <div className="section-content">
              <SectionContent id={activeSection} />
            </div>
          </main>

          <footer className="footer">
            <p>
              &copy; 2025. Leontyev Modeli Interaktiv Tahlili. React/TSX orqali
              yaratildi.
            </p>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
