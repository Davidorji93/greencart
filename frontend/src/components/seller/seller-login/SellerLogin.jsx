import { useEffect, useState } from "react";
import { useAppContext } from "../../../context/AppContext";
import toast from "react-hot-toast";

const SellerLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const { isSeller, setIsSeller, navigate, axios } = useAppContext();

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  /* ---------------- VALIDATION ---------------- */
  const validate = () => {
    let newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ---------------- SUBMIT ---------------- */
  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      if (!validate()) return;

      const { data } = await axios.post("/api/v1/seller/login", {
        email,
        password,
      });

      if (data.success) {
        setIsSeller(true);
        toast.success(data.message);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message);
    }
  };

  return (
    !isSeller && (
      <form
        onSubmit={submitHandler}
        className="min-h-screen flex items-center text-sm text-gray-600"
      >
        <div className="flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:w-88 rounded-lg shadow-xl border border-gray-200">
          <p className="text-2xl font-medium m-auto">
            Seller
            <span className="text-primary">Login</span>
          </p>

          {/* EMAIL */}
          <div className="w-full">
            <p>Email Address</p>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-200 w-full p-2 mt-1 rounded outline-primary"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="w-full">
            <p>Password</p>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-200 w-full p-2 mt-1 rounded outline-primary"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="bg-primary w-full text-white py-2 rounded cursor-pointer hover:bg-primary-dull transition"
          >
            Login
          </button>
        </div>
      </form>
    )
  );
};

export default SellerLogin;
