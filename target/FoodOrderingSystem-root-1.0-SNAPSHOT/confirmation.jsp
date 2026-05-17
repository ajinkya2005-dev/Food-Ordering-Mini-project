<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.*, com.food.Order" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>Order Confirmed – QuickBite</title>
  <link rel="stylesheet" href="css/style.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
</head>
<body class="confirm-page">

<nav class="navbar">
  <div class="logo">🍽 QuickBite</div>
  <div class="nav-links">
    <a href="index.html">Menu</a>
    <a href="orders.jsp">My Orders</a>
  </div>
</nav>

<%
  Order order = (Order) request.getAttribute("order");
%>

<main class="confirm-main">
  <div class="confirm-card">
    <div class="confirm-icon">✅</div>
    <h1>Order Placed!</h1>
    <p class="confirm-sub">Thank you, <strong><%= order.getCustomerName() %></strong>! Your food is being prepared.</p>

    <div class="confirm-details">
      <div class="detail-row"><span>Order ID</span><strong>#<%= order.getOrderId() %></strong></div>
      <div class="detail-row"><span>Phone</span><strong><%= order.getPhone() %></strong></div>
      <div class="detail-row"><span>Address</span><strong><%= order.getAddress() %></strong></div>
      <div class="detail-row"><span>Payment</span><strong><%= order.getPayment() %></strong></div>
      <div class="detail-row"><span>Items</span><strong><%= order.getItems() %></strong></div>
      <div class="detail-row total-row-confirm"><span>Total Paid</span><strong>₹<%= order.getTotalAmount() %></strong></div>
    </div>

    <div class="confirm-actions">
      <a href="index.html" class="btn-outline">← Back to Menu</a>
      <a href="orders.jsp" class="btn-solid">View All Orders</a>
    </div>
  </div>
</main>

</body>
</html>
