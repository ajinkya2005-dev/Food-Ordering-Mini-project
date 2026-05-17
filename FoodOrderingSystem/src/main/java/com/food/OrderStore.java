package com.food;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Simple in-memory store for all orders.
 * (No database needed for this mini project.)
 */
public class OrderStore {
    private static final List<Order> orders = new ArrayList<>();

    public static synchronized void addOrder(Order order) {
        orders.add(order);
    }

    public static synchronized List<Order> getOrders() {
        return Collections.unmodifiableList(orders);
    }
}
