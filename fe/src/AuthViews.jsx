import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

/**
 * Login screen.
 * - If backend says OTP_REQUIRED, we redirect to the OTP page.
 * - If backend returns a token, we log in normally.
 */
export function LoginPage({ apiBase, parseJson, onOtpRequired, onAuthSuccess }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // allow cookies if backend sets one
        body: JSON.stringify(form),
      });
      const data = await parseJson(res, {});
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);

      // 2FA path: backend says OTP is required, so move to OTP step.
      if (data.status === "OTP_REQUIRED") {
        onOtpRequired(data);
        return;
      }

      // Non-2FA fallback: if token is present, accept it.
      if (data.token) {
        onAuthSuccess(data.token);
        navigate("/dashboard", { replace: true });
      } else {
        throw new Error("Unexpected login response. Try again.");
      }
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="min-h-screen flex items-center justify-center bg-white p-4">
  <div className="max-w-md w-full mx-auto bg-white border border-gray-300 rounded-xl p-8 shadow-lg">
    {/* Header Section */}
    <div className="text-center mb-8">
      <h2 className="text-2xl font-bold text-gray-800">Login</h2>
    </div>

    {/* Login Form */}
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Enter your email"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Password</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Enter your password"
            required
          />
        </label>
      </div>

      {/* Submit Button */}
      <button
        className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Signing In...
          </div>
        ) : (
          "Login"
        )}
      </button>
    </form>

    {/* Error Message */}
    {error && (
      <div className="mt-6 rounded-lg border border-red-300 bg-red-50 text-red-800 px-4 py-3">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    )}

    {/* Footer Links */}
    <div className="mt-8 pt-6 border-t border-gray-300 text-center">
      <p className="text-gray-600 text-sm">
        Don't have an account?{' '}
        <Link to="/register" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
          Sign up here
        </Link>
      </p>
    </div>
  </div>
</div>
  );
}

/**
 * Registration screen.
 * - Saves user, then sends them to login to start the OTP flow.
 */
export function RegisterPage({ apiBase, parseJson, onRegistered }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${apiBase}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const data = await parseJson(res, {});
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      // Registration success: send user to login to do OTP.
      onRegistered?.();
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="min-h-screen flex items-center justify-center bg-white p-4">
  <div className="max-w-md w-full mx-auto bg-white border border-gray-300 rounded-xl p-8 shadow-lg">
    {/* Header Section */}
    <div className="text-center mb-8">
      <h2 className="text-2xl font-bold text-gray-800">Register</h2>
    </div>

    {/* Registration Form */}
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Name</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter your name"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Enter your email"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">Password</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Enter your password"
            required
            minLength="8"
          />
        </label>
      </div>

      {/* Submit Button */}
      <button
        className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Creating Account...
          </div>
        ) : (
          "Register"
        )}
      </button>
    </form>

    {/* Error Message */}
    {error && (
      <div className="mt-6 rounded-lg border border-red-300 bg-red-50 text-red-800 px-4 py-3">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{error}</span>
        </div>
      </div>
    )}

    {/* Footer Links */}
    <div className="mt-8 pt-6 border-t border-gray-300 text-center">
      <p className="text-gray-600 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
          Sign in here
        </Link>
      </p>
    </div>
  </div>
</div>
  );
}

/**
 * OTP screen.
 * - Reads the email that needs verification (passed from login).
 * - Posts the code to /auth/verify-otp.
 * - On success, returns the token to the parent to finish login.
 */
export function OtpPage({ apiBase, parseJson, pendingEmail, onVerified, onReset }) {
  const [email, setEmail] = useState(pendingEmail || "");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Keep the email field synced with what parent passes.
  useEffect(() => {
    setEmail(pendingEmail || "");
  }, [pendingEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${apiBase}/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, code }),
      });
      const data = await parseJson(res, {});
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      if (!data.token) throw new Error("No token received. Please try again.");
      onVerified(data.token);
    } catch (err) {
      setError(err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="min-h-screen flex items-center justify-center bg-white p-4">
  <div className="max-w-md w-full mx-auto bg-white border border-gray-300 rounded-xl p-8 shadow-lg">
    {/* Header Section */}
    <div className="text-center mb-8">
      <h2 className="text-2xl font-bold text-gray-800">Verify OTP</h2>
      <p className="text-gray-600 mt-2">Enter the code sent to your email</p>
    </div>

    {/* OTP Form */}
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email Address</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-gray-700">OTP Code</span>
          <input
            className="w-full mt-1 rounded-lg bg-gray-50 border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter 6-digit code"
            required
            maxLength="6"
            pattern="[0-9]{6}"
          />
        </label>
      </div>

      {/* OTP Timer/Info */}
      <div className="bg-gray-50 rounded-lg border border-gray-300 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-700 text-sm">Code expires in: <span className="font-bold text-blue-600">02:45</span></span>
          </div>
          <button
            type="button"
            onClick={() => console.log('Resend code')}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            Resend Code
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        type="submit"
        disabled={loading}
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Verifying...
          </div>
        ) : (
          "Verify OTP"
        )}
      </button>
    </form>

    {/* Footer Links */}
    <div className="mt-8 pt-6 border-t border-gray-300 text-center">
      <p className="text-gray-600 text-sm">
        Need help?{' '}
        <a href="#" className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
          Contact Support
        </a>
      </p>
    </div>
  </div>
</div>
  );
}
