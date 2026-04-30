import { LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { clearAuthError, loginUser } from "../redux/authSlice.js";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((state) => state.auth);
  const [form, setForm] = useState({ email: "", password: "" });

  useEffect(() => {
    if (token) navigate("/dashboard");
  }, [navigate, token]);

  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const submit = async (event) => {
    event.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) navigate("/dashboard");
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to manage your work queue.">
      <form className="mt-6 space-y-4" onSubmit={submit}>
        {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
            type="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            required
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-mint"
            type="password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            required
          />
        </label>
        <button
          className="flex w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-2.5 font-medium text-white transition hover:bg-slate-700 disabled:opacity-60"
          disabled={loading}
          type="submit"
        >
          <LogIn size={18} />
          {loading ? "Signing in" : "Sign in"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500">
        New here?{" "}
        <Link className="font-medium text-mint" to="/register">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
