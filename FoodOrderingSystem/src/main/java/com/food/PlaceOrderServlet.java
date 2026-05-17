package com.food;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;
import java.io.IOException;

@WebServlet("/PlaceOrderServlet")
public class PlaceOrderServlet extends HttpServlet {

    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        // Read form parameters
        String customerName = request.getParameter("customerName");
        String phone        = request.getParameter("phone");
        String address      = request.getParameter("address");
        String payment      = request.getParameter("payment");
        String items        = request.getParameter("orderItems");
        String totalStr     = request.getParameter("totalAmount");

        int total = 0;
        try { total = Integer.parseInt(totalStr); } catch (NumberFormatException ignored) {}

        // Create and save order
        Order order = new Order(customerName, phone, address, payment, items, total);
        OrderStore.addOrder(order);

        // Pass order to confirmation JSP
        request.setAttribute("order", order);
        request.getRequestDispatcher("/confirmation.jsp").forward(request, response);
    }
}
