A full-stack application that allows users to search inventory, manage suppliers, and analyze inventory data using a relational database.

Tech Stack:
   Backend:
      Node.js
      Express.js
      PostgreSQL (Database)

   Frontend:
      HTML
      CSS
      JavaScript
   Tools:
      Thunder Client (API testing)
      VS Code

Features:
   1. Inventory Search (Frontend + API):
      Search products by name (case-insensitive)
      Filter by:
         Category
         Minimum price
         Maximum price
         Combine multiple filters
         Displays results in list/table
         “No results found” handling

   2. Inventory Management (Backend)
         Add suppliers (POST /supplier)
         Add inventory (POST /inventory)
         Fetch all inventory (GET /inventory)
         Supplier validation before inserting inventory
         Input validation:
         Quantity ≥ 0
         Price > 0
   3. Aggregation Feature
         Group inventory by supplier
         Calculate total inventory value (quantity × price)
         Sort suppliers by highest value



Run Backend Server
   cd backend
   npm start

Server will run at:

http://localhost:3000

  
Run Frontend

Open:
   frontend/index.html in your browser


Final Outcome

This project demonstrates:

Full-stack development
REST API design
SQL database modeling
Data validation and integrity
Aggregation queries