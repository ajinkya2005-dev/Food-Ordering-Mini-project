# 🍽 QuickBite – Food Ordering System
**Mini Project | Web Technology Lab | HTML + CSS + JS + JSP + Servlet**

---

## 📁 Project Structure

```
FoodOrderingSystem/
├── WebContent/
│   ├── index.html          ← Menu page (home)
│   ├── checkout.html       ← Customer details form
│   ├── confirmation.jsp    ← Order success page (JSP)
│   ├── orders.jsp          ← View all orders (JSP)
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── menu.js         ← Menu render + cart logic
│   │   └── checkout.js     ← Checkout summary
│   └── WEB-INF/
│       └── web.xml
└── src/
    └── com/food/
        ├── Order.java          ← Order model (POJO)
        ├── OrderStore.java     ← In-memory storage
        └── PlaceOrderServlet.java ← Servlet (handles POST)
```

---

## ⚙️ Setup in Eclipse (No Maven needed)

### Step 1 – Create Dynamic Web Project
1. Open Eclipse → File → New → **Dynamic Web Project**
2. Name it: `FoodOrderingSystem`
3. Target runtime: **Apache Tomcat 10.x** (or 9.x)
4. Click Finish

### Step 2 – Add Files
- Copy all files from `WebContent/` into your project's `WebContent/` folder
- Copy `src/com/food/*.java` into your project's `src/` folder

### Step 3 – Add Servlet JAR (if not using Tomcat 10)
- Right-click project → **Build Path → Add External JARs**
- Add `servlet-api.jar` from your Tomcat `lib/` folder

> **Tomcat 10 users**: Use `jakarta.servlet` (already in Tomcat 10 lib).  
> **Tomcat 9 users**: Change `jakarta.servlet.*` → `javax.servlet.*` in the Servlet file.

### Step 4 – Run
- Right-click project → **Run As → Run on Server**
- Choose Tomcat → Finish
- Open browser: `http://localhost:8080/FoodOrderingSystem/`

---

## 🔄 How It Works

| Step | Technology | Description |
|------|-----------|-------------|
| 1 | HTML + CSS | User browses menu on `index.html` |
| 2 | JavaScript | Cart management, localStorage |
| 3 | HTML Form | Customer fills details on `checkout.html` |
| 4 | Servlet | `PlaceOrderServlet.java` handles POST, creates Order |
| 5 | JSP | `confirmation.jsp` displays order summary |
| 6 | JSP + Java | `orders.jsp` reads from `OrderStore` and lists all orders |

---

## 📌 Features
- 🍕 16 food items across 4 categories (Starters, Main, Desserts, Drinks)
- 🛒 Cart with quantity controls (add/remove items)
- 📋 Order placement via Servlet
- ✅ Confirmation page with Order ID (JSP)
- 📊 View all orders table (JSP)
- 📱 Responsive design

---

## 👨‍💻 Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6)
- **Backend**: Java Servlet, JSP
- **Server**: Apache Tomcat 10
- **Storage**: In-memory (Java List) – no database required
