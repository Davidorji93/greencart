import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import Loading from "../../components/loading/Loading";

const VerifyPayment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { axios } = useAppContext();

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const reference = searchParams.get("reference");

        if (!reference) {
          toast.error("Invalid payment reference");
          return navigate("/cart");
        }

        const { data } = await axios.get(
          `/api/v1/order/verify-payment?reference=${reference}`
        );

        if (data.success) {
          toast.success("Payment successful");
          navigate("/my-orders"); 
        } else {
          toast.error(data.message);
          navigate("/cart");
        }
      } catch (error) {
        toast.error(error.message);
        navigate("/cart");
      }
    };

    verifyPayment();
  }, []);

  return <Loading/>;
};

export default VerifyPayment;