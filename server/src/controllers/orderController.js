import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  const { orderItems, shippingAddress } = req.body;

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    return res.status(400).json({ message: "Your cart is empty" });
  }

  const requiredFields = [
    "fullName", "phone", "address", "city", "state", "postalCode"
  ];

  if (!shippingAddress || requiredFields.some(
    field => !String(shippingAddress[field] || "").trim()
  )) {
    return res.status(400).json({
      message: "Please provide complete shipping details"
    });
  }

  const session = await mongoose.startSession();

  try {
    let createdOrder;

    await session.withTransaction(async () => {
      const items = [];
      let totalPrice = 0;

      for (const item of orderItems) {
        const quantity = Number(item.quantity);

        if (
          !mongoose.isValidObjectId(item.product) ||
          !Number.isInteger(quantity) ||
          quantity < 1
        ) {
          throw new Error("Invalid product or quantity");
        }

        const product = await Product.findById(item.product).session(session);

        if (!product) throw new Error("Product not found");

        if (product.stock < quantity) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        const stockUpdate = await Product.updateOne(
          { _id: product._id, stock: { $gte: quantity } },
          { $inc: { stock: -quantity } },
          { session }
        );

        if (stockUpdate.modifiedCount !== 1) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }

        items.push({
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity
        });

        totalPrice += product.price * quantity;
      }

      const orders = await Order.create([{
        user: req.user._id,
        orderItems: items,
        shippingAddress,
        paymentMethod: "COD",
        totalPrice
      }], { session });

      createdOrder = orders[0];
    });

    res.status(201).json({
      message: "Order placed successfully",
      order: createdOrder
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  } finally {
    await session.endSession();
  }
};


// GET MY ORDERS
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET SINGLE ORDER
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (
      order.user._id.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADMIN GET ALL ORDERS
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      totalOrders: orders.length,
      orders
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADMIN UPDATE ORDER STATUS
export const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;

    const validStatuses = [
      "Pending", "Processing", "Shipped", "Delivered", "Cancelled"
    ];

    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = orderStatus;

    const updatedOrder = await order.save();

    res.status(200).json({
      message: "Order status updated successfully",
      order: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// dashbord stats


export const getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalOrders = await Order.countDocuments();

    // Exclude cancelled orders from total revenue
    const revenueResult = await Order.aggregate([
      {
        $match: {
          orderStatus: { $ne: "Cancelled" }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalPrice" }
        }
      }
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    // Get revenue for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          orderStatus: { $ne: "Cancelled" },
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m",
              date: "$createdAt",
              timezone: "Asia/Kolkata"
            }
          },
          revenue: { $sum: "$totalPrice" }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    const recentOrders = await Order.find({})
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue,
      monthlyRevenue,
      recentOrders
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};