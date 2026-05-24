import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { register } from "../service/auth.api";
import { setUser } from "../auth.slice";

const Register = () => {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.username || !formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }
    if (formData.username.length < 3) {
      setError("Username must be at least 3 characters.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (!/[A-Z]/.test(formData.password)) {
      setError("Password must contain at least one uppercase letter.");
      return;
    }
    if (!/[0-9]/.test(formData.password)) {
      setError("Password must contain at least one number.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await register({ username: formData.username, email: formData.email, password: formData.password });
      dispatch(setUser(response.user));
      navigate("/");
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      if (apiErrors && apiErrors.length > 0) {
        setError(apiErrors.map((e) => e.message).join(" "));
      } else {
        setError(err?.response?.data?.message || err?.message || "Registration failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const passwordStrength = () => {
    const p = formData.password;
    if (!p) return null;
    if (p.length < 6) return { label: "Weak", color: "#555", width: "25%" };
    if (p.length < 10) return { label: "Fair", color: "#888", width: "50%" };
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) return { label: "Strong", color: "#fff", width: "100%" };
    return { label: "Good", color: "#bbb", width: "75%" };
  };

  const strength = passwordStrength();
  const inputBase = { background: "#0f0f0f", border: "1px solid #2a2a2a", color: "#fff" };
  const onFocus = (e) => { e.target.style.borderColor = "#ffffff"; e.target.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.15)"; };
  const onBlur = (e) => { e.target.style.borderColor = "#2a2a2a"; e.target.style.boxShadow = "none"; };

  return (
    <div className="min-h-screen flex" style={{ background: "#080808", fontFamily: "'Inter', sans-serif" }}>

      {/* ── Left Panel — Hero ── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-16 relative overflow-hidden"
        style={{ background: "#0f0f0f", borderRight: "1px solid #1a1a1a" }}
      >
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow blob */}
        <div
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
            transform: "translate(30%, 30%)",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#fff" }}>
              <svg className="w-4 h-4" fill="#080808" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight" style={{ color: "#fff" }}>Perplexity</span>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-px" style={{ background: "#fff" }} />
            <span className="text-xs uppercase tracking-[0.2em] font-medium" style={{ color: "#666" }}>
              Join thousands of researchers
            </span>
          </div>

          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight mb-6" style={{ color: "#fff" }}>
            Start your<br />
            <span style={{ color: "#555" }}>journey today.</span>
          </h1>

          <p className="text-base leading-relaxed mb-10 max-w-sm" style={{ color: "#444" }}>
            Create your free account and unlock access to AI-powered research tools that help you find answers, explore ideas, and generate insights instantly.
          </p>
        </div>

        {/* Footer */}
        <div className="relative z-10 pt-8" style={{ borderTop: "1px solid #1a1a1a" }}>
          <p className="text-xs" style={{ color: "#2a2a2a" }}>
            © {new Date().getFullYear()} Perplexity Cohort · Free to start · No credit card required
          </p>
        </div>
      </div>

      {/* ── Right Panel — Form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16" style={{ background: "#080808" }}>
        <div className="w-full max-w-md">

          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#fff" }}>
              <svg className="w-4 h-4" fill="#080808" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-lg" style={{ color: "#fff" }}>Perplexity</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2" style={{ color: "#fff" }}>Create account</h2>
            <p className="text-sm" style={{ color: "#444" }}>
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium transition-colors duration-200"
                style={{ color: "#aaa" }}
                onMouseEnter={(e) => (e.target.style.color = "#fff")}
                onMouseLeave={(e) => (e.target.style.color = "#aaa")}
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* Error */}
          {error && (
            <div
              className="mb-6 flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
              style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #333", color: "#ccc" }}
            >
              <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9v4a1 1 0 102 0V9a1 1 0 10-2 0zm1-4a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Username */}
            <div>
              <label htmlFor="reg-username" className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#444" }}>
                Username
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#333" }}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
                <input
                  id="reg-username" type="text" name="username"
                  value={formData.username} onChange={handleChange}
                  placeholder="johndoe" autoComplete="username"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm transition-all duration-200 outline-none"
                  style={inputBase} onFocus={onFocus} onBlur={onBlur}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#444" }}>
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#333" }}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  id="reg-email" type="email" name="email"
                  value={formData.email} onChange={handleChange}
                  placeholder="you@example.com" autoComplete="email"
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl text-sm transition-all duration-200 outline-none"
                  style={inputBase} onFocus={onFocus} onBlur={onBlur}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "#444" }}>
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#333" }}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  id="reg-password" type={showPassword ? "text" : "password"} name="password"
                  value={formData.password} onChange={handleChange}
                  placeholder="••••••••" autoComplete="new-password"
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl text-sm transition-all duration-200 outline-none"
                  style={inputBase} onFocus={onFocus} onBlur={onBlur}
                />
                <button
                  type="button" onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-200"
                  style={{ color: "#333" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#888")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>

              {/* Strength meter */}
              {strength && (
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: "#1a1a1a" }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: strength.width, background: strength.color }}
                    />
                  </div>
                  <span className="text-xs" style={{ color: "#444" }}>{strength.label}</span>
                </div>
              )}

              {/* Requirements */}
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {[
                  { label: "6+ chars", pass: formData.password.length >= 6 },
                  { label: "Uppercase", pass: /[A-Z]/.test(formData.password) },
                  { label: "Number", pass: /[0-9]/.test(formData.password) },
                ].map((req) => (
                  <span key={req.label} className="flex items-center gap-1 text-xs" style={{ color: req.pass ? "#aaa" : "#333" }}>
                    <span>{req.pass ? "✓" : "○"}</span>
                    {req.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Terms */}
            <p className="text-xs" style={{ color: "#333" }}>
              By creating an account you agree to our{" "}
              <a href="#" style={{ color: "#666" }}
                onMouseEnter={(e) => (e.target.style.color = "#aaa")}
                onMouseLeave={(e) => (e.target.style.color = "#666")}>Terms</a>{" "}
              and{" "}
              <a href="#" style={{ color: "#666" }}
                onMouseEnter={(e) => (e.target.style.color = "#aaa")}
                onMouseLeave={(e) => (e.target.style.color = "#666")}>Privacy Policy</a>.
            </p>

            {/* Submit */}
            <button
              type="submit" disabled={isLoading}
              className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#fff", color: "#080808" }}
              onMouseEnter={(e) => !isLoading && (e.currentTarget.style.background = "#e0e0e0")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Creating account…
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-4">
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
            <span className="text-xs" style={{ color: "#2a2a2a" }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: "#1a1a1a" }} />
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
            style={{ background: "#0f0f0f", border: "1px solid #2a2a2a", color: "#555" }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#444"; e.currentTarget.style.color = "#aaa"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#2a2a2a"; e.currentTarget.style.color = "#555"; }}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z" />
              <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987z" />
              <path fill="#4A90D9" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21z" />
              <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067z" />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;