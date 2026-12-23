import React from "react";
import  { useState } from "react";
const Donation = () => {
  const [amount, setAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  const displayRazorpay = async () => {
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    // Call backend to create order
    const response = await fetch("http://localhost:5000/api/donation/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, donorName, donorEmail }),
    });

    const order = await response.json();

    const options = {
      key: "rzp_test_Se9NHdJQC6Ujf9", // replace with your Razorpay Key ID
      amount: order.amount,
      currency: order.currency,
      name: "RefugeeAid",
      description: "Donation for Refugee Support",
      order_id: order.id, // important!
      handler: async function (response) {
        // Send payment details to backend for verification
        await fetch("http://localhost:5000/api/donation/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(response),
        });

        alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: donorName,
        email: donorEmail,
      },
      theme: { color: "#3399cc" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h2 className="text-3xl font-bold mb-6">Support RefugeeAid</h2>
      <p className="max-w-xl mx-auto mb-8 text-gray-600 text-center">
        Your contribution helps provide shelter, food, and education to refugees in need.
      </p>

      <input
        type="text"
        placeholder="Your Name"
        value={donorName}
        onChange={(e) => setDonorName(e.target.value)}
        className="px-4 py-2 border rounded mb-4 w-64"
      />
      <input
        type="email"
        placeholder="Your Email"
        value={donorEmail}
        onChange={(e) => setDonorEmail(e.target.value)}
        className="px-4 py-2 border rounded mb-4 w-64"
      />
      <input
        type="number"
        placeholder="Enter amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="px-4 py-2 border rounded mb-4 w-64"
      />

      <button
        onClick={displayRazorpay}
        className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
      >
        Donate Now
      </button>
    </div>
  );
};

export default Donation;
