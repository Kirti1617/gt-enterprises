import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import Button from "../components/ui/Button";
import Logo from "../components/ui/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-brand-50/60 to-white px-6 text-center">
      <Logo />
      <p className="mt-10 font-display text-7xl font-extrabold text-gradient">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-bold text-ink-900">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-ink-500">
        The page you're looking for doesn't exist or has been moved. Let's get
        you back on track.
      </p>
      <div className="mt-8 flex gap-3">
        <Button as={Link} to="/">
          <Home className="size-4" /> Go home
        </Button>
        <Button as={Link} to="/app" variant="secondary">
          <ArrowLeft className="size-4" /> Dashboard
        </Button>
      </div>
    </div>
  );
}
