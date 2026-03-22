import Address from "../models/Address.js";

export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;

    const userId = req.user._id; 

    await Address.create({ ...address, userId });

    res.status(201).json({
      success: true,
      message: "Address added successfully",
    });
  } catch (error) {
    console.error("addAddress error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const getAddresses = async (req, res) => {
  try {
    const userId = req.user._id; 

    const addresses = await Address.find({ userId });

    res.status(200).json({
      success: true,
      addresses,
    });
  } catch (error) {
    console.error("getAddresses error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};