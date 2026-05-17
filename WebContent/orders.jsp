<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%@ page import="java.util.*, com.food.Order, com.food.OrderStore" %>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>All Orders – QuickBite</title>
  <link rel="stylesheet" href="css/style.css"/>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
</head>
<body class="orders-page">

<nav class="navbar">
  <div class="logo">🍽 QuickBite</div>
  <div class="nav-links">
    <a href="index.html">Menu</a>
    <a href="orders.jsp" class="active">My Orders</a>
  </div>
</nav>

<main class="orders-main">
  <h1 class="orders-title">All Orders</h1>

  <%
    List<Order> orders = OrderStore.getOrders();
    if (orders.isEmpty()) {
  %>
    <div class="no-orders">
      <p>🍽 No orders placed yet.</p>
      <a href="index.html" class="btn-solid">Order Now</a>
    </div>
  <%
    } else {
  %>
    <div class="orders-table-wrapper">
      <table class="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <%
            for (Order o : orders) {
          %>
          <tr>
            <td>#<%= o.getOrderId() %></td>
            <td><%= o.getCustomerName() %></td>
            <td><%= o.getPhone() %></td>
            <td class="items-cell"><%= o.getItems() %></td>
            <td>₹<%= o.getTotalAmount() %></td>
            <td><%= o.getPayment() %></td>
            <td><span class="status-badge">Confirmed</span></td>
          </tr>
          <%
            }
          %>
        </tbody>
      </table>
    </div>
  <%
    }
  %>
</main>

</body>
</html>
