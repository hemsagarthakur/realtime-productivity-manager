import { CheckCircle2 } from "lucide-react";

const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <main className="min-h-screen bg-[#f7f8fb] px-4 py-8">
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 md:grid-cols-[1fr_420px]">
        <div className="hidden md:block">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-md bg-mint text-white">
            <CheckCircle2 size={26} />
          </div>
          <h1 className="max-w-xl text-5xl font-semibold leading-tight text-ink">
            Real-Time Productivity Management System
          </h1>
          <p className="mt-5 max-w-lg text-lg text-slate-600">
            A focused mini SaaS for tracking work, surfacing urgent tasks, and keeping teams aligned instantly.
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-ink">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  );
};

export default AuthLayout;
