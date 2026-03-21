import Order from "../models/Order.js";
import Product from "../models/Product.js";
import axios from "axios"




// Place order with Cash on Delivery (COD)
export const placeOrderCOD = async (req, res) => {
  try {
    const { items, address } = req.body;

    // Make sure req.user._id exists
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated properly",
      });
    }

    const userId = req.user._id;

    if (!address || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Address required or cart is empty. Cannot place order.",
      });
    }

    // Calculate amount properly
    let amount = 0;
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product}`,
        });
      }
      amount += product.offerPrice * item.quantity;
    }

    // Add tax
    amount += Math.floor(amount * 0.07);

    // Create order
    const order = await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
      status: "order placed",
      isPaid: false,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("placeOrderCOD error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while placing order: " + error.message,
    });
  }
};

// Place order with online payment gateway stripe
export const placeOrderPayStack = async (req, res) => {
  try {
    const { items, address } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const userId = req.user._id;

    if (!address || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Address required or cart is empty",
      });
    }

    let amount = 0;
    let productData = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product}`,
        });
      }

      productData.push({
        name: product.name,
        price: product.offerPrice,
        quantity: item.quantity,
      });

      amount += product.offerPrice * item.quantity;
    }

    const tax = Math.floor(amount * 0.07);
    const totalAmount = amount + tax;

    // ✅ Create order first
    const order = await Order.create({
      userId,
      items,
      amount: totalAmount,
      address,
      paymentType: "online",
      status: "pending",
      isPaid: false,
    });

    // ✅ Paystack requires amount in kobo
    const paystackAmount = totalAmount * 100;

    // ⚠️ Make sure user email exists
    const email = req.user.email;

    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        email,
        amount: paystackAmount,
        callback_url: `${process.env.FRONTEND_URL}/verify-payment`,
        metadata: {
          order_id: order._id.toString(),
          user_id: userId.toString(),
        },
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return res.status(200).json({
      success: true,
      url: response.data.data.authorization_url,
    });
  } catch (error) {
    console.error("Paystack error:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "Error placing order",
    });
  }
};

// Verify payment 
export const verifyPaystackPayment = async (req, res) => {
  try {
    const { reference } = req.query;

    if (!reference) {
      return res.status(400).json({
        success: false,
        message: "Missing payment reference",
      });
    }

    // 🔍 Verify transaction with Paystack
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const paymentData = response.data.data;

    if (paymentData.status !== "success") {
      return res.status(400).json({
        success: false,
        message: "Payment not successful",
      });
    }

    // ✅ Extract metadata
    const { order_id } = paymentData.metadata;

    // ✅ Update order
    const order = await Order.findByIdAndUpdate(
      order_id,
      {
        isPaid: true,
        status: "confirmed",
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified",
    });
  } catch (error) {
    console.error("Verify error:", error.response?.data || error.message);
    return res.status(500).json({
      success: false,
      message: "Payment verification failed",
    });
  }
};


// Get Orders by user Id - Using authenticated user
export const getUserOrders = async (req, res) => {
  try {
    // Get userId from authenticated user
    if (!req.user || !req.user._id) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const userId = req.user._id;

    // Fetch orders for this user
    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate({
        path: "items.product",
        model: "product",
      })
      .populate({
        path: "address",
        model: "address",
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("getUserOrders error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching orders",
    });
  }
};

// Get all Orders (seller)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product")
      .populate("address")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("getAllOrders error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching all orders",
    });
  }
};

// Update order status
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("updateOrderStatus error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating order status",
    });
  }
};
