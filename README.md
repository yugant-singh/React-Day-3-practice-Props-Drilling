# React Props Drilling Practice Project 
Live-Demo - 

This project is created to **practice Props Drilling in React** using a simple UI based on **Marvel-themed user cards**.

---

##  What is this project about?

In this project:

* Data is stored in the **App component**
* That data is passed down to **Card component**
* Some specific values are further passed to the **Button component**

This helps in understanding **how props flow from parent to child components** in React.

---

##  Tech Stack

* ⚛️ React (Functional Components)
* 🧩 Props Drilling
* 🎨 Basic CSS (optional)
* 📦 Dummy data (Marvel-inspired)

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Card.jsx
│   └── Button.jsx
│
├── App.jsx
└── index.js
```

---

## 🔁 Props Flow (Props Drilling)

```
App.jsx
  ↓ (user data)
Card.jsx
  ↓ (follow status)
Button.jsx
```

* `App.jsx` → sends `user` object to `Card`
* `Card.jsx` → sends `follow` status as prop to `Button`
* `Button.jsx` → displays **Follow / Following** based on prop value

---

## 🧩 Features Implemented

* ✅ Props drilling practice
* ✅ Conditional rendering (Follow / Following)
* ✅ Number formatting (K & M)
* ✅ Reusable components
* ✅ Clean component structure

---

## 🔢 Number Formatting Logic

* `1000+` → **K**
* `1,000,000+` → **M**

Example:

* `823` → 823
* `9,823` → 9.8K
* `9,823,450` → 9.8M

---

##  How to Run the Project

```bash
npm install
npm start
```

---

##  Learning Outcome

* Better understanding of **props drilling**
* How data flows in React
* Component reusability
* Conditional UI rendering

---

##  Preview

Marvel-style profile cards showing:

* Cover Image
* Profile Image
* Name & Title
* Likes, Posts, Views
* Follow / Following button

---

## 🙌 Author

**Yugant Singh**
React Learner | Frontend Developer

---

## ⭐ Note

This project is for **learning & practice purposes only**.

Feel free to fork, clone, or improve it 😊
