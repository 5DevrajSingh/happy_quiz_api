const express = require("express");
const router = express.Router();
const Cart = require("../model/Cart");

// ------------------ Get Cart Products ------------------
router.get("/cart/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.findOne({ userId }).populate("products.productId");

    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }

    let totalPrice = 0;
    let discountedPrice = 0;
    let totalItems = 0;

    const cartProducts = cart.products.map((item) => {
      const product = item.productId;
      const quantity = item.quantity;
      totalItems += quantity;

      const productTotal = product.price * quantity;
      const productDiscounted =
        product.price *
        (1 - (product.discountPercentage || 0) / 100) *
        quantity;

      totalPrice += productTotal;
      discountedPrice += productDiscounted;

      return {
        product,
        quantity,
        total: productTotal,
        discountedTotal: productDiscounted,
      };
    });

    const platformFee = 5; // fixed amount example
    const grandTotal = discountedPrice + platformFee;

    res.status(200).json({
      success: true,
      userId: cart.userId,
      totalItems,
      totalPrice,
      discountedPrice,
      platformFee,
      grandTotal,
      products: cartProducts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// ------------------ Add Product to Cart ------------------
router.post("/cart/add", async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
      return res
        .status(400)
        .json({ success: false, message: "userId and productId required" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      // Agar cart nahi hai to naya create karo
      cart = new Cart({ userId, products: [{ productId, quantity }] });
    } else {
      // Agar product already cart me hai, quantity update karo
      const productIndex = cart.products.findIndex(
        (p) => p.productId.toString() === productId
      );

      if (productIndex > -1) {
        cart.products[productIndex].quantity += quantity || 1;
      } else {
        cart.products.push({ productId, quantity: quantity || 1 });
      }
    }

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Product added to cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

// ------------------ Remove Product from Cart ------------------
router.delete("/cart/remove/:userId/:productId", async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res
        .status(404)
        .json({ success: false, message: "Cart not found" });
    }

    cart.products = cart.products.filter(
      (p) => p.productId.toString() !== productId
    );

    await cart.save();

    res.status(200).json({
      success: true,
      message: "Product removed from cart",
      cart,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
});

module.exports = router;
