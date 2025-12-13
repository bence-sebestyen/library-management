# 📚 Library Management

This is a full-stack management application for a library, built with **`Java Spring Boot`** and **`React + Vite`**.

---

![Books](/frontend/public/books.png)

## FEATURES

- **Authentication (JWT):** Users must register and log in to access the system.

- **Dashboard:** After logging in, users are greeted with a homepage that displays key statistics, including the total count of books and readers.

- **Full CRUD Functionality:** The application supports all essential **C**reate, **R**ead, **U**pdate, and **D**elete operations for both books and readers.

- **Search:** A dedicated search function allows users to find a specific item by its unique ID (ISBN for a book or a Library Card Number for a reader).

- **Sorting:** All lists can be dynamically sorted by various columns in both ascending and descending order.

- **Interactive UI:** Actions like adding, updating, or deleting items are handled in user-friendly modal pop-ups. The system provides clear toast notifications, using [`react-hot-toast`](https://github.com/timolins/react-hot-toast) for user feedback.

- **Data:** Comes with placeholder data using [`java-faker`](https://github.com/DiUS/java-faker)

---

## TECHNOLOGIES USED

| Category               | Technology                        |
| :--------------------- | :-------------------------------- |
| **Runtime/Language**   | `Java 24`                         |
| **Framework**          | `Spring Boot`                     |
| **Persistence**        | `Spring Data JPA` (Hibernate)     |
| **Database**           | `MySQL`                           |
| **Security**           | `Spring Security`                 |
| **Authentication**     | `JWT` (JJWT)                      |
| **Build Tool**         | `Maven`                           |
| **Frontend Library**   | `React.js`                        |
| **Development**        | `Vite`                            |
| **Styling/UI**         | `Bootstrap` and `Bootstrap Icons` |
| **Package Management** | `npm` / `Node.js`                 |

---

## GETTING STARTED

Follow these instructions to get a copy of the project up and running on your local machine.

### PREREQUISITES

- [Node.js](https://nodejs.org/)
- [MySQL](https://www.mysql.com/)
- JDK 24+

### INSTALLATION

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/bence-sebestyen/library-management
    ```

2.  **Navigate to the project directory:**

    ```bash
    cd library-management
    ```

3.  **Install dependencies:**

    ```bash
    cd frontend/
    npm install
    ```

4.  **Set up environment variables:**
    Create a `.env` file in the root directory and add your configuration:

    ```env
    DB_URL=your_db_url
    DB_USERNAME=your_username
    DB_PASSWORD=your_password
    JWT_SECRET=your_secret
    ```

5.  **Run the application:**
    ```bash
    mvn spring-boot:run
    # open another terminal
    cd frontend
    npm run dev
    ```

---

## CONTRIBUTING

Contributions, issues, and feature requests are welcome! :) Feel free to check the [issues page](https://github.com/bence-sebestyen/library-management/issues).

---
