import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import AuthLayout from "../../components/layout/AuthLayout";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import SocialAuth from "../../components/ui/SocialAuth";

export default function Login() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/app");
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your GT Enterprises portal."
      footer={
        <>
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-brand-600 hover:text-brand-700"
          >
            Create one
          </Link>
        </>
      }
    >
      <form className="space-y-5" onSubmit={handleSubmit}>
        <Input
          id="email"
          type="email"
          label="Email address"
          placeholder="you@company.com"
          icon={Mail}
          required
        />
        <div>
          <Input
            id="password"
            type={show ? "text" : "password"}
            label="Password"
            placeholder="••••••••"
            icon={Lock}
            required
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 hover:text-ink-800"
          >
            {show ? (
              <>
                <EyeOff className="size-3.5" /> Hide password
              </>
            ) : (
              <>
                <Eye className="size-3.5" /> Show password
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-600">
            <input
              type="checkbox"
              className="size-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
            />
            Remember me
          </label>
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" size="lg">
          Sign in <ArrowRight className="size-5" />
        </Button>
      </form>

      <SocialAuth />
    </AuthLayout>
  );
}
