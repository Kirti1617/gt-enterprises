import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Building2, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import SocialAuth from "../../components/ui/SocialAuth";

const STRENGTH = ["Too short", "Weak", "Fair", "Good", "Strong"];

function scorePassword(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

export default function Register() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState("");
  const score = scorePassword(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start distributing with GT Enterprises in minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="name"
            label="Full name"
            placeholder="Jane Doe"
            icon={User}
            required
          />
          <Input
            id="company"
            label="Company"
            placeholder="Acme Retail"
            icon={Building2}
            required
          />
        </div>
        <Input
          id="email"
          type="email"
          label="Work email"
          placeholder="you@company.com"
          icon={Mail}
          required
        />
        <div>
          <Input
            id="password"
            type={show ? "text" : "password"}
            label="Password"
            placeholder="Create a strong password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="mt-2 flex items-center justify-between">
            <div className="flex gap-1.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    "h-1.5 w-10 rounded-full transition-colors " +
                    (i < score
                      ? score <= 1
                        ? "bg-red-400"
                        : score === 2
                          ? "bg-amber-400"
                          : score === 3
                            ? "bg-lime-400"
                            : "bg-emerald-500"
                      : "bg-ink-200")
                  }
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-800"
            >
              {show ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              {show ? "Hide" : "Show"}
            </button>
          </div>
          {password && (
            <p className="mt-1.5 text-xs text-ink-500">
              Password strength:{" "}
              <span className="font-medium text-ink-700">{STRENGTH[score]}</span>
            </p>
          )}
        </div>

        <label className="flex items-start gap-2 text-sm text-ink-600">
          <input
            type="checkbox"
            required
            className="mt-0.5 size-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
          />
          <span>
            I agree to the{" "}
            <a href="#" className="font-medium text-brand-600 hover:text-brand-700">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="font-medium text-brand-600 hover:text-brand-700">
              Privacy Policy
            </a>
            .
          </span>
        </label>

        <Button type="submit" className="w-full" size="lg">
          Create account <ArrowRight className="size-5" />
        </Button>
      </form>

      <SocialAuth />
    </AuthLayout>
  );
}
