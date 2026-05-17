package com.food;

public class Order {
    private static int counter = 1000;

    private int orderId;
    private String customerName;
    private String phone;
    private String address;
    private String payment;
    private String items;
    private int totalAmount;

    public Order(String customerName, String phone, String address,
                 String payment, String items, int totalAmount) {
        this.orderId = ++counter;
        this.customerName = customerName;
        this.phone = phone;
        this.address = address;
        this.payment = payment;
        this.items = items;
        this.totalAmount = totalAmount;
    }

    // Getters
    public int getOrderId()        { return orderId; }
    public String getCustomerName(){ return customerName; }
    public String getPhone()       { return phone; }
    public String getAddress()     { return address; }
    public String getPayment()     { return payment; }
    public String getItems()       { return items; }
    public int getTotalAmount()    { return totalAmount; }
}
