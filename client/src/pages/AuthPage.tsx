import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../components/layout/MainLayout";
import Logo from "../components/Logo";
import { useAppStore } from "../store/useAppStore";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function AuthPage({ isLogin = true }: { isLogin?: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setAuth } = useAppStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      setAuth(data.token, data.user);
      navigate("/workspace");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="flex-grow flex items-center justify-center px-lg py-xl">
        <div className="w-full max-w-[1000px] grid md:grid-cols-2 rounded-3xl overflow-hidden border border-ink/15">
          <div className="hidden md:flex flex-col justify-between bg-ink text-background p-xl min-h-[560px]">
            <Logo size={44} variant="dark" />
            <div>
              <div className="font-serif-display text-[54px] leading-[0.95]">
                {isLogin ? <>Back to the <span className="italic text-gold-soft">verdict.</span></> : <>Write it. <span className="italic text-gold-soft">Run it.</span></>}
              </div>
              <div className="mt-lg inline-block font-serif-display text-[26px] text-gold border-2 border-gold rounded-md px-md pb-1 -rotate-2">Accepted</div>
            </div>
            <div className="font-code-md text-[10px] uppercase tracking-[0.28em] text-background/40">Sample run / CodePro</div>
          </div>

          <div className="bg-surface p-xl flex flex-col justify-center">
            <div className="font-code-md text-[11px] uppercase tracking-[0.28em] text-ink/50 mb-md">{isLogin ? "Log in" : "Sign up"}</div>
            <h1 className="font-serif-display text-[44px] leading-none text-ink mb-sm">
              {isLogin ? "Welcome back" : "Create account"}
            </h1>
            <p className="font-body-md text-ink/60 mb-lg">
              {isLogin
                ? "Enter your credentials to access your workspace."
                : "Sign up to start compiling and executing code in the cloud."}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
              {error && (
                <div className="bg-error/10 text-error p-sm rounded-lg text-center font-body-md">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-xs">
                <label className="font-code-md text-[11px] uppercase tracking-[0.22em] text-ink/60" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  className="bg-transparent border border-ink/20 rounded-full px-md py-sm text-ink font-body-md focus:border-gold focus:outline-none transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-xs">
                <label className="font-code-md text-[11px] uppercase tracking-[0.22em] text-ink/60" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  required
                  className="bg-transparent border border-ink/20 rounded-full px-md py-sm text-ink font-body-md focus:border-gold focus:outline-none transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-sm w-full bg-ink text-background py-sm rounded-full font-body-md font-medium hover:bg-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Please wait..." : isLogin ? "Log in" : "Sign up"}
              </button>
            </form>

            <div className="mt-lg font-body-md text-ink/60">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => navigate(isLogin ? "/signup" : "/login")}
                className="text-gold underline underline-offset-4"
              >
                {isLogin ? "Sign up" : "Log in"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
