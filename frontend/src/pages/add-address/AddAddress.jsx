import { useState } from "react";
import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useEffect } from "react";

// Reusable input component
const InputField = ({ type, placeholder, name, handleChange, address }) => (
  <input
    type={type}
    placeholder={placeholder}
    onChange={handleChange}
    name={name}
    value={address[name]}
    className="w-full border border-gray-500/30 rounded px-3 py-2.5 outline-none text-gray-500 focus:border-primary transition"
  />
);

const AddAddress = () => {
  const { axios, user, navigate } = useAppContext();
  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!address.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!address.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!address.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(address.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!address.street.trim()) newErrors.street = "Street is required";
    if (!address.city.trim()) newErrors.city = "City is required";
    if (!address.state.trim()) newErrors.state = "State is required";
    if (!address.country.trim()) newErrors.country = "Country is required";

    if (!address.zipCode.trim()) {
      newErrors.zipCode = "Zipcode is required";
    }

    if (!address.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10,15}$/.test(address.phone)) {
      newErrors.phone = "Invalid phone number";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!validate()) return;
    try {
      const { data } = await axios.post("/api/v1/address/add", {
        address,
        userId: user._id,
      });
      if (data.success) {
        toast.success(data.message);
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, []);

  return (
    <div className="mt-16 pb-16">
      <p className="text-2xl md:text-3xl text-gray-500">
        Add Shipping <span className="font-semibold text-primary">Address</span>
      </p>

      <div className="flex flex-col-reverse md:flex-row justify-between mt-10">
        <div className="flex-1 max-w-md">
          <form onSubmit={submitHandler} className="space-y-3 mt-6 text-sm">
            {/* First + Last Name */}
            <div className="flex gap-3">
              <div className="w-full">
                <InputField
                  name="firstName"
                  type="text"
                  placeholder="First Name"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName}
                  </p>
                )}
              </div>

              <div className="w-full">
                <InputField
                  name="lastName"
                  type="text"
                  placeholder="Last Name"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <InputField
                name="email"
                type="email"
                placeholder="Email Address"
                handleChange={handleChange}
                address={address}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Street */}
            <div>
              <InputField
                name="street"
                type="text"
                placeholder="Street Address"
                handleChange={handleChange}
                address={address}
              />
              {errors.street && (
                <p className="text-red-500 text-xs mt-1">{errors.street}</p>
              )}
            </div>

            {/* City + State */}
            <div className="flex gap-3">
              <div className="w-full">
                <InputField
                  name="city"
                  type="text"
                  placeholder="City"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.city && (
                  <p className="text-red-500 text-xs mt-1">{errors.city}</p>
                )}
              </div>

              <div className="w-full">
                <InputField
                  name="state"
                  type="text"
                  placeholder="State"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.state && (
                  <p className="text-red-500 text-xs mt-1">{errors.state}</p>
                )}
              </div>
            </div>

            {/* Zip + Country */}
            <div className="flex gap-3">
              <div className="w-full">
                <InputField
                  name="zipCode"
                  type="text"
                  placeholder="Zip Code"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.zipCode && (
                  <p className="text-red-500 text-xs mt-1">{errors.zipCode}</p>
                )}
              </div>

              <div className="w-full">
                <InputField
                  name="country"
                  type="text"
                  placeholder="Country"
                  handleChange={handleChange}
                  address={address}
                />
                {errors.country && (
                  <p className="text-red-500 text-xs mt-1">{errors.country}</p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div>
              <InputField
                name="phone"
                type="text"
                placeholder="Phone Number"
                handleChange={handleChange}
                address={address}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded mt-4 cursor-pointer uppercase"
            >
              Save Address
            </button>
          </form>
        </div>

        <img
          className="md:mr-16 mb-16 md:mt-0"
          src={assets.add_address_iamge}
          alt="Add address"
        />
      </div>
    </div>
  );
};

export default AddAddress;
