# 🔢 ShivaX | The Smart Calculator

A simple yet powerful **web-based calculator** built using **HTML, CSS, and JavaScript**.  
It provides a clean interface for performing basic arithmetic operations and is an ideal project for beginners exploring **DOM manipulation** and **event-driven programming** in JavaScript.  

---

## ✨ Features
- Perform all basic operations:
  - ➕ Addition  
  - ➖ Subtraction  
  - ✖️ Multiplication  
  - ➗ Division  
  - % Modulus  
- Special buttons:  
  - 🧹 **AC** → Clear all input  
  - ❌ **DEL** → Delete last character  
  - **00** → Insert double zero quickly  
  - **.** → Decimal point support  
  - ✅ **ANS** → Displays result of entered expression  
- Real-time display of input expression  
- Responsive and lightweight  

---

## 🛠️ Technologies Used
- **HTML5** – Calculator structure  
- **CSS3** – Styling & layout  
- **JavaScript (ES6)** – Core logic & event handling  

---

## 🚀 How to Run
1. Clone the repository:
   ```bash
   git clone https://github.com/shivaa05/Basic-Calculator.git
   ```
2. Navigate to the project folder:
   ```bash
   cd Basic-Calculator
   ```
3. Open the file `index.html` in any modern browser.  
   Your calculator is ready! 🎉  

---

## 📷 Preview
(Add your screenshot here, for example:)  
![Calculator Screenshot](./screenshot.png)

---

## 📚 How It Works
- Each button (`0-9, +, -, *, /, %, .`) updates the expression string `s`.  
- The **display** updates dynamically (`main.innerHTML = s`).  
- `DEL` removes the last character.  
- `AC` clears the entire input.  
- `ANS` uses JavaScript’s built-in `eval()` function to evaluate the string expression and display the result.  

---

## ⚠️ Note
- The calculator currently uses **`eval()`**, which is fine for learning projects but not recommended for production apps due to potential security risks.  
- For advanced projects, consider building a **custom expression parser**.  

---

## 🤝 Contributing
Want to improve this project?  
1. Fork the repo  
2. Create a new branch (`feature-xyz`)  
3. Commit your changes  
4. Push and create a Pull Request  

---

## 📜 License
This project is licensed under the **MIT License** – free to use, modify, and share. 

## Live Project Link
https://shivaa05.github.io/Basic-Calculator/
