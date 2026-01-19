import { useNavigate } from "react-router-dom";

const difficulties = [
  { id: "easy", label: "Лёгкий" },
  { id: "medium", label: "Нормальный" },
  { id: "hard", label: "Сложный" },
] as const;

export type DifficultyId = (typeof difficulties)[number]["id"];

export const DifficultyScreen = () => {
  const navigate = useNavigate();

  const handleSelect = (difficulty: DifficultyId) => {
    navigate("/game", { state: { difficulty } });
  };

  return (
    <main className="screen difficulty-screen">
      <div className="screen__content">
        <h1 className="screen__title">Выберите сложность</h1>
        <div className="difficulty-list">
          {difficulties.map((item) => (
            <button
              key={item.id}
              className="btn btn-secondary difficulty-list__item"
              onClick={() => handleSelect(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};
