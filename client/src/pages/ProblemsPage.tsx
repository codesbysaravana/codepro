import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import { useAppStore } from "../store/useAppStore";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

interface Problem {
  id: number;
  title: string;
  difficulty: string;
}

export default function ProblemsPage() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { setCurrentProblemId } = useAppStore();

  useEffect(() => {
    fetch(`${API_BASE}/api/problems`)
      .then((res) => res.json())
      .then((data) => {
        setProblems(data.problems || []);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load problems:", err);
        setIsLoading(false);
      });
  }, []);

  const handleProblemClick = (id: number) => {
    setCurrentProblemId(id);
    navigate("/workspace");
  };

  const diffClass = (d: string) =>
    d.toLowerCase() === "easy" ? "text-[#2F7D4F] border-[#2F7D4F]/40"
    : d.toLowerCase() === "medium" ? "text-gold border-gold/50"
    : "text-[#B3382F] border-[#B3382F]/40";

  return (
    <MainLayout>
      <div className="max-w-container-max mx-auto px-lg py-xl w-full flex-grow">
        <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 mb-md">The archive / {problems.length} problems</div>
        <h1 className="font-serif-display text-[88px] leading-[0.9] tracking-[-0.02em] text-ink mb-xl">Problems<span className="text-gold">.</span></h1>

        {isLoading ? (
          <div className="font-code-md text-[12px] uppercase tracking-[0.22em] text-ink/50 py-xl">Loading</div>
        ) : (
          <div className="border-t border-ink/15">
            {problems.map((problem) => (
              <div
                key={problem.id}
                onClick={() => handleProblemClick(problem.id)}
                className="group grid grid-cols-[64px_1fr_110px_32px] items-center gap-md py-lg border-b border-ink/15 cursor-pointer px-md hover:bg-ink transition-colors duration-300"
              >
                <span className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 group-hover:text-gold-soft">{String(problem.id).padStart(3, "0")}</span>
                <span className="font-serif-display text-[34px] leading-none text-ink group-hover:text-background">{problem.title}</span>
                <span className={`font-code-md text-[10px] uppercase tracking-[0.22em] border rounded-full px-md py-xs text-center ${diffClass(problem.difficulty)}`}>{problem.difficulty}</span>
                <span className="text-gold text-right transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
            ))}
            {problems.length === 0 && (
              <div className="py-xl font-code-md text-[12px] uppercase tracking-[0.22em] text-ink/50">No problems found.</div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
