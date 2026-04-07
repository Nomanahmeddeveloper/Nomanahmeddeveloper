export interface Topic {
  id: string;
  title: string;
  urduTitle: string;
  description: string;
  urduDescription: string;
  details: {
    point: string;
    urduPoint: string;
  }[];
  codeExample: string;
  whereToUse: string;
  urduWhereToUse: string;
  realWorldExample: string;
  urduRealWorldExample: string;
  projectCode: string;
  htmlCode?: string;
  cssCode?: string;
  urduProjectExplanation: string[];
}

export const JS_COURSE_DATA: Topic[] = [
  {
    id: "variables",
    title: "Variables (let, const)",
    urduTitle: "Variables (let, const)",
    description: "Variables are containers for storing data values.",
    urduDescription: "Variables ڈیٹا کو اسٹور کرنے کے لیے استعمال ہوتے ہیں۔",
    details: [
      { point: "let: Used for variables that can change later.", urduPoint: "let: ان ویری ایبلز کے لیے استعمال ہوتا ہے جن کی ویلیو بعد میں تبدیل ہو سکتی ہے۔" },
      { point: "const: Used for variables that stay constant.", urduPoint: "const: ان ویری ایبلز کے لیے استعمال ہوتا ہے جن کی ویلیو تبدیل نہیں ہوتی۔" }
    ],
    codeExample: `let age = 25;\nage = 26; // Allowed\n\nconst name = "Ali";\n// name = "Ahmed"; // Error!`,
    whereToUse: "Use 'let' for counters in loops and 'const' for API keys or fixed values.",
    urduWhereToUse: "لوپس میں کاؤنٹرز کے لیے 'let' اور فکسڈ ویلیوز جیسے API keys کے لیے 'const' استعمال کریں۔",
    realWorldExample: "Storing a user's score in a game (let) vs storing the game's title (const).",
    urduRealWorldExample: "گیم میں اسکور اسٹور کرنا (let) اور گیم کا نام اسٹور کرنا (const)۔",
    projectCode: `let score = 0;\nconst gameTitle = "Super Runner";\n\nfunction updateScore() {\n  score += 10;\n  document.getElementById("score").innerText = score;\n}`,
    htmlCode: `<div class="game-card">\n  <h1>Super Runner</h1>\n  <p>Score: <span id="score">0</span></p>\n  <button onclick="updateScore()">Add Points</button>\n</div>`,
    cssCode: `.game-card {\n  padding: 20px;\n  background: #f3f4f6;\n  border-radius: 10px;\n  text-align: center;\n}\nbutton {\n  background: #fbbf24;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 5px;\n  cursor: pointer;\n}`,
    urduProjectExplanation: [
      "HTML میں ہم نے ایک اسکور بورڈ اور بٹن بنایا ہے۔",
      "CSS کے ذریعے ہم نے کارڈ کو ڈیزائن کیا ہے۔",
      "JS میں 'let score' استعمال کیا گیا ہے تاکہ اسکور کو اپ ڈیٹ کیا جا سکے۔",
      "بٹن دبانے پر 'updateScore' فنکشن چلتا ہے اور اسکرین پر اسکور بدل جاتا ہے۔"
    ]
  },
  {
    id: "data-types",
    title: "Data Types",
    urduTitle: "ڈیٹا کی اقسام (Data Types)",
    description: "JavaScript has several types of data like String, Number, Boolean, Array, and Object.",
    urduDescription: "جاوا اسکرپٹ میں مختلف قسم کا ڈیٹا ہوتا ہے جیسے اسٹرنگ، نمبر، بولین، ایرے اور آبجیکٹ۔",
    details: [
      { point: "String: Text data inside quotes.", urduPoint: "String: اقتباسات (quotes) کے اندر لکھا گیا ٹیکسٹ۔" },
      { point: "Number: Integers or decimals.", urduPoint: "Number: نمبرز یا اعشاریہ والے نمبرز۔" },
      { point: "Boolean: true or false.", urduPoint: "Boolean: صحیح (true) یا غلط (false)۔" },
      { point: "Array: List of items.", urduPoint: "Array: چیزوں کی ایک لسٹ۔" },
      { point: "Object: Key-value pairs.", urduPoint: "Object: کی-ویلیو جوڑے (Key-value pairs)۔" }
    ],
    codeExample: `let name = "Zain"; // String\nlet price = 100; // Number\nlet isPaid = true; // Boolean\nlet colors = ["red", "blue"]; // Array\nlet user = { id: 1, name: "Zain" }; // Object`,
    whereToUse: "Use Objects to represent complex entities like a User or Product.",
    urduWhereToUse: "کسی پیچیدہ چیز جیسے صارف (User) یا پروڈکٹ کو ظاہر کرنے کے لیے آبجیکٹ استعمال کریں۔",
    realWorldExample: "An e-commerce product has a name (string), price (number), and features (array).",
    urduRealWorldExample: "ای کامرس پروڈکٹ کا نام (string)، قیمت (number) اور خصوصیات (array) ہوتی ہیں۔",
    projectCode: `const product = {\n  name: "Laptop",\n  price: 50000,\n  inStock: true,\n  tags: ["electronics", "computers"]\n};\n\nconsole.log(\`Product: \${product.name}, Price: \${product.price}\`);`,
    urduProjectExplanation: [
      "آبجیکٹ کے اندر مختلف ڈیٹا ٹائپس (String, Number, Boolean, Array) ایک ساتھ استعمال کی گئی ہیں۔",
      "یہ ایک پروڈکٹ کی تمام معلومات کو ایک جگہ جمع کرنے کا بہترین طریقہ ہے۔"
    ]
  },
  {
    id: "functions",
    title: "Functions (Normal + Arrow)",
    urduTitle: "فنکشنز (Functions)",
    description: "Functions are blocks of code designed to perform a particular task.",
    urduDescription: "فنکشنز کوڈ کے وہ بلاکس ہیں جو کسی خاص کام کو انجام دینے کے لیے بنائے جاتے ہیں۔",
    details: [
      { point: "Normal Function: Traditional way using 'function' keyword.", urduPoint: "Normal Function: 'function' کی ورڈ استعمال کرنے کا روایتی طریقہ۔" },
      { point: "Arrow Function: Modern, shorter syntax introduced in ES6.", urduPoint: "Arrow Function: جدید اور مختصر طریقہ جو ES6 میں متعارف کرایا گیا۔" }
    ],
    codeExample: `// Normal Function\nfunction greet(name) {\n  return "Hello " + name;\n}\n\n// Arrow Function\nconst greetArrow = (name) => "Hello " + name;`,
    whereToUse: "Use Arrow functions for callbacks and short logic.",
    urduWhereToUse: "کال بیکس اور مختصر لاجک کے لیے ایرو فنکشنز استعمال کریں۔",
    realWorldExample: "A function that calculates the total price of items in a shopping cart.",
    urduRealWorldExample: "ایک فنکشن جو شاپنگ کارٹ میں موجود اشیاء کی کل قیمت کا حساب لگاتا ہے۔",
    projectCode: `const calculateTotal = (price, quantity) => price * quantity;\n\nconst total = calculateTotal(500, 3);\nconsole.log(\`Total Bill: \${total}\`);`,
    urduProjectExplanation: [
      "calculateTotal ایک ایرو فنکشن ہے جو قیمت اور مقدار لیتا ہے۔",
      "یہ فنکشن حساب کر کے رزلٹ واپس (return) کرتا ہے۔",
      "ایرو فنکشن کوڈ کو مختصر اور پڑھنے میں آسان بناتا ہے۔"
    ]
  },
  {
    id: "conditions",
    title: "Conditions (if/else)",
    urduTitle: "شرائط (Conditions)",
    description: "Conditions allow you to execute code based on whether a statement is true or false.",
    urduDescription: "کنڈیشنز آپ کو اس بنیاد پر کوڈ چلانے کی اجازت دیتی ہیں کہ آیا کوئی بیان درست ہے یا غلط۔",
    details: [
      { point: "if: Runs code if condition is true.", urduPoint: "if: اگر شرط درست ہو تو کوڈ چلتا ہے۔" },
      { point: "else: Runs code if condition is false.", urduPoint: "else: اگر شرط غلط ہو تو یہ کوڈ چلتا ہے۔" }
    ],
    codeExample: `let balance = 500;\n\nif (balance >= 100) {\n  console.log("You can buy this!");\n} else {\n  console.log("Insufficient balance.");\n}`,
    whereToUse: "Use for login checks, age verification, or feature toggles.",
    urduWhereToUse: "لاگ ان چیک، عمر کی تصدیق، یا فیچر ٹوگلز کے لیے استعمال کریں۔",
    realWorldExample: "Checking if a user is logged in before showing the dashboard.",
    urduRealWorldExample: "ڈیش بورڈ دکھانے سے پہلے یہ چیک کرنا کہ آیا صارف لاگ ان ہے یا نہیں۔",
    projectCode: `const isLoggedIn = true;\n\nif (isLoggedIn) {\n  console.log("Welcome to Dashboard!");\n} else {\n  console.log("Please login first.");\n}`,
    urduProjectExplanation: [
      "isLoggedIn ایک بولین ویری ایبل ہے جو صارف کی حالت بتاتا ہے۔",
      "if کنڈیشن چیک کرتی ہے کہ اگر ویلیو true ہے تو ڈیش بورڈ دکھاؤ۔",
      "else پارٹ تب چلتا ہے جب صارف لاگ ان نہ ہو۔"
    ]
  },
  {
    id: "loops",
    title: "Loops (for, map, forEach)",
    urduTitle: "لوپس (Loops)",
    description: "Loops are used to repeat a block of code multiple times.",
    urduDescription: "لوپس کوڈ کے ایک بلاک کو بار بار چلانے کے لیے استعمال ہوتے ہیں۔",
    details: [
      { point: "for: Classic loop with a counter.", urduPoint: "for: کاؤنٹر کے ساتھ روایتی لوپ۔" },
      { point: "forEach: Executes a function for each array element.", urduPoint: "forEach: ایرے کے ہر عنصر کے لیے ایک فنکشن چلاتا ہے۔" },
      { point: "map: Creates a new array by performing a function on each element.", urduPoint: "map: ہر عنصر پر کام کر کے ایک نیا ایرے بناتا ہے۔" }
    ],
    codeExample: `const nums = [1, 2, 3];\n\n// map example\nconst doubled = nums.map(n => n * 2); // [2, 4, 6]\n\n// forEach example\nnums.forEach(n => console.log(n));`,
    whereToUse: "Use 'map' when you want to transform data into a new list (common in React).",
    urduWhereToUse: "جب آپ ڈیٹا کو ایک نئی لسٹ میں تبدیل کرنا چاہیں تو 'map' استعمال کریں (React میں عام ہے)۔",
    realWorldExample: "Displaying a list of products on a webpage from an array of data.",
    urduRealWorldExample: "ڈیٹا کے ایک ایرے سے ویب پیج پر پروڈکٹس کی لسٹ دکھانا۔",
    projectCode: `const products = ["Mobile", "Laptop", "Watch"];\n\nproducts.forEach((item, index) => {\n  console.log(\`Item \${index + 1}: \${item}\`);\n});`,
    urduProjectExplanation: [
      "forEach لوپ ایرے کے ہر آئٹم پر باری باری جاتا ہے۔",
      "index کا استعمال کر کے ہم آئٹم کا نمبر بھی دکھا سکتے ہیں۔",
      "یہ لسٹ ڈسپلے کرنے کے لیے بہت مفید ہے۔"
    ]
  },
  {
    id: "dom-basics",
    title: "DOM Manipulation",
    urduTitle: "DOM مینیپولیشن (DOM Manipulation)",
    description: "The Document Object Model (DOM) allows JS to interact with HTML.",
    urduDescription: "ڈاکیومنٹ آبجیکٹ ماڈل (DOM) جاوا اسکرپٹ کو HTML کے ساتھ بات چیت کرنے کی اجازت دیتا ہے۔",
    details: [
      { point: "document.querySelector: Selects an element from HTML.", urduPoint: "document.querySelector: HTML سے کسی ایلیمنٹ کو منتخب کرتا ہے۔" },
      { point: "textContent: Changes the text inside an element.", urduPoint: "textContent: ایلیمنٹ کے اندر کا ٹیکسٹ تبدیل کرتا ہے۔" },
      { point: "classList: Adds or removes CSS classes.", urduPoint: "classList: CSS کلاسز کو شامل یا ختم کرتا ہے۔" },
      { point: "style: Changes inline CSS styles.", urduPoint: "style: ان لائن CSS اسٹائلز کو تبدیل کرتا ہے۔" }
    ],
    codeExample: `const btn = document.querySelector("#myBtn");\nbtn.textContent = "Clicked!";\nbtn.style.backgroundColor = "blue";\nbtn.classList.add("active");`,
    whereToUse: "Use to update the UI dynamically without refreshing the page.",
    urduWhereToUse: "پیج ریفریش کیے بغیر UI کو متحرک طور پر اپ ڈیٹ کرنے کے لیے استعمال کریں۔",
    realWorldExample: "Changing the color of a button when it is clicked.",
    urduRealWorldExample: "جب بٹن پر کلک کیا جائے تو اس کا رنگ تبدیل کرنا۔",
    projectCode: `const box = document.querySelector(".box");\nconst btn = document.querySelector(".btn");\n\nbtn.addEventListener("click", () => {\n  box.style.backgroundColor = "tomato";\n  box.style.transform = "scale(1.1)";\n});`,
    htmlCode: `<div class="container">\n  <div class="box"></div>\n  <button class="btn">Change Color</button>\n</div>`,
    cssCode: `.box {\n  width: 100px;\n  height: 100px;\n  background: #3b82f6;\n  transition: 0.3s;\n  margin-bottom: 10px;\n}\n.container { display: flex; flex-direction: column; align-items: center; }`,
    urduProjectExplanation: [
      "HTML میں ایک نیلا ڈبہ (box) اور بٹن بنایا گیا ہے۔",
      "CSS میں ڈبے کا سائز اور ٹرانزیشن سیٹ کی گئی ہے۔",
      "JS میں بٹن پر کلک کرنے سے ڈبے کا رنگ 'tomato' ہو جاتا ہے۔",
      "اس کے ساتھ ڈبے کا سائز بھی تھوڑا بڑا (scale) ہو جاتا ہے۔"
    ]
  },
  {
    id: "events",
    title: "Event Listeners",
    urduTitle: "ایونٹ لسنرز (Event Listeners)",
    description: "Events are actions that happen in the browser, like clicks or key presses.",
    urduDescription: "ایونٹس وہ اعمال ہیں جو براؤزر میں ہوتے ہیں، جیسے کلک یا بٹن دبانا۔",
    details: [
      { point: "click: Happens when an element is clicked.", urduPoint: "click: جب کسی ایلیمنٹ پر کلک کیا جائے۔" },
      { point: "input: Happens when text is typed in a field.", urduPoint: "input: جب کسی فیلڈ میں ٹیکسٹ ٹائپ کیا جائے۔" },
      { point: "submit: Happens when a form is submitted.", urduPoint: "submit: جب کوئی فارم جمع (submit) کیا جائے۔" }
    ],
    codeExample: `const input = document.querySelector("input");\ninput.addEventListener("input", (e) => {\n  console.log(e.target.value);\n});`,
    whereToUse: "Use to make your website interactive.",
    urduWhereToUse: "اپنی ویب سائٹ کو انٹرایکٹو بنانے کے لیے استعمال کریں۔",
    realWorldExample: "Showing a search suggestion as the user types in a search bar.",
    urduRealWorldExample: "سرچ بار میں ٹائپ کرتے وقت صارف کو تجاویز دکھانا۔",
    projectCode: `const input = document.querySelector("input");\nconst output = document.querySelector(".count");\n\ninput.addEventListener("input", (e) => {\n  const length = e.target.value.length;\n  output.textContent = \`Characters: \${length}\`;\n  output.style.color = length > 10 ? "red" : "green";\n});`,
    htmlCode: `<div class="input-group">\n  <input type="text" placeholder="Type something...">\n  <p class="count">Characters: 0</p>\n</div>`,
    cssCode: `input {\n  padding: 10px;\n  border: 2px solid #ddd;\n  border-radius: 8px;\n  width: 100%;\n}\n.count { font-weight: bold; margin-top: 5px; }`,
    urduProjectExplanation: [
      "یہ ایک لائیو کیریکٹر کاؤنٹر (Character Counter) ہے۔",
      "جیسے ہی آپ ٹائپ کرتے ہیں، 'input' ایونٹ چلتا ہے۔",
      "JS ٹیکسٹ کی لمبائی (length) چیک کرتا ہے اور اسے اسکرین پر دکھاتا ہے۔",
      "اگر 10 سے زیادہ الفاظ ہوں تو رنگ سرخ (red) ہو جاتا ہے۔"
    ]
  },
  {
    id: "forms",
    title: "Forms & Validation",
    urduTitle: "فارمز اور تصدیق (Forms & Validation)",
    description: "Handling user input and ensuring it is correct before processing.",
    urduDescription: "صارف کے ڈیٹا کو ہینڈل کرنا اور پروسیسنگ سے پہلے اس کے درست ہونے کو یقینی بنانا۔",
    details: [
      { point: "preventDefault: Stops the page from refreshing on submit.", urduPoint: "preventDefault: فارم جمع ہونے پر پیج کو ریفریش ہونے سے روکتا ہے۔" },
      { point: "Validation: Checking if email is valid or password is long enough.", urduPoint: "Validation: یہ چیک کرنا کہ ای میل درست ہے یا پاس ورڈ کافی لمبا ہے۔" }
    ],
    codeExample: `form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const email = emailInput.value;\n  if (!email.includes("@")) {\n    alert("Invalid Email!");\n  }\n});`,
    whereToUse: "Registration pages, contact forms, and search bars.",
    urduWhereToUse: "رجسٹریشن پیجز، کانٹیکٹ فارمز اور سرچ بارز میں۔",
    realWorldExample: "Preventing a user from signing up if they haven't filled in all required fields.",
    urduRealWorldExample: "اگر صارف نے تمام ضروری فیلڈز نہیں بھریں تو اسے سائن اپ کرنے سے روکنا۔",
    projectCode: `const form = document.querySelector("form");\nconst msg = document.querySelector(".msg");\n\nform.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const name = document.querySelector("#name").value;\n  if (name === "") {\n    msg.textContent = "Please enter your name!";\n    msg.className = "msg error";\n  } else {\n    msg.textContent = "Success!";\n    msg.className = "msg success";\n  }\n});`,
    htmlCode: `<form>\n  <input id="name" type="text" placeholder="Your Name">\n  <button type="submit">Submit</button>\n  <p class="msg"></p>\n</form>`,
    cssCode: `form { display: flex; flex-direction: column; gap: 10px; }\n.error { color: red; }\n.success { color: green; }\ninput { padding: 8px; border: 1px solid #ccc; }`,
    urduProjectExplanation: [
      "فارم سبمٹ ہونے پر 'preventDefault' پیج کو ریفریش ہونے سے روکتا ہے۔",
      "JS چیک کرتا ہے کہ ان پٹ خالی تو نہیں ہے۔",
      "خالی ہونے پر سرخ رنگ میں غلطی (error) کا میسج دکھایا جاتا ہے۔",
      "درست ہونے پر سبز رنگ میں کامیابی (success) کا میسج ملتا ہے۔"
    ]
  },
  {
    id: "modern-js",
    title: "Modern JS (ES6+)",
    urduTitle: "جدید جاوا اسکرپٹ (ES6+)",
    description: "New features that make JS easier to write.",
    urduDescription: "نئے فیچرز جو جاوا اسکرپٹ لکھنا آسان بناتے ہیں۔",
    details: [
      { point: "Template Literals: Use backticks \` \` for easy strings.", urduPoint: "Template Literals: آسان اسٹرنگز کے لیے بیک ٹِکس \` \` کا استعمال۔" },
      { point: "Destructuring: Extract values from arrays or objects easily.", urduPoint: "Destructuring: ایرے یا آبجیکٹ سے ویلیوز کو آسانی سے نکالنا۔" },
      { point: "Spread Operator (...): Copy or combine arrays/objects.", urduPoint: "Spread Operator (...): ایرے یا آبجیکٹ کو کاپی یا یکجا کرنا۔" },
      { point: "Optional Chaining (?.): Safely access nested properties.", urduPoint: "Optional Chaining (?.): گہرائی میں موجود پراپرٹیز تک محفوظ طریقے سے رسائی۔" }
    ],
    codeExample: `// Template Literal\nconst msg = \`Hello \${name}\`;\n\n// Destructuring\nconst { age } = user;\n\n// Spread\nconst newArr = [...oldArr, 4];\n\n// Optional Chaining\nconst city = user?.address?.city;`,
    whereToUse: "Everywhere in modern development, especially with React/Vue.",
    urduWhereToUse: "جدید ڈویلپمنٹ میں ہر جگہ، خاص طور پر React/Vue کے ساتھ۔",
    realWorldExample: "Formatting a dynamic string for a notification message.",
    urduRealWorldExample: "نوٹیفکیشن میسج کے لیے ایک ڈائنامک اسٹرنگ بنانا۔",
    projectCode: `const user = { name: "Ahmed", role: "Admin" };\nconst { name, role } = user; // Destructuring\n\nconst notify = \`User \${name} has logged in as \${role}.\`; // Template Literal\nconsole.log(notify);`,
    urduProjectExplanation: [
      "Destructuring کے ذریعے آبجیکٹ سے ڈیٹا نکالنا بہت آسان ہو گیا ہے۔",
      "Template Literals (\` \`) کے ذریعے ویری ایبلز کو اسٹرنگ میں شامل کرنا آسان ہے۔",
      "یہ جدید طریقہ کوڈ کو صاف ستھرا رکھتا ہے۔"
    ]
  },
  {
    id: "async-js",
    title: "Async JS (Promises, Async/Await)",
    urduTitle: "ایسینک جاوا اسکرپٹ (Async JS)",
    description: "Handling tasks that take time, like fetching data from a server.",
    urduDescription: "ان کاموں کو ہینڈل کرنا جو وقت لیتے ہیں، جیسے سرور سے ڈیٹا لانا۔",
    details: [
      { point: "Callbacks: Functions passed as arguments (basic idea).", urduPoint: "Callbacks: وہ فنکشنز جو دوسرے فنکشنز کو بطور آرگیومنٹ دیے جاتے ہیں۔" },
      { point: "Promises: An object representing future completion of a task.", urduPoint: "Promises: ایک آبجیکٹ جو مستقبل میں کسی کام کے مکمل ہونے کو ظاہر کرتا ہے۔" },
      { point: "Async/Await: Modern way to handle promises cleanly.", urduPoint: "Async/Await: پرومیسز کو صاف ستھرے طریقے سے ہینڈل کرنے کا جدید طریقہ۔" },
      { point: "Fetch API: Used to get data from external URLs.", urduPoint: "Fetch API: بیرونی URLs سے ڈیٹا حاصل کرنے کے لیے استعمال ہوتا ہے۔" }
    ],
    codeExample: `async function getData() {\n  try {\n    const res = await fetch("https://api.example.com/data");\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.error(err);\n  }\n}`,
    whereToUse: "Loading user profiles, weather data, or news feeds from APIs.",
    urduWhereToUse: "API سے یوزر پروفائلز، موسم کا ڈیٹا، یا نیوز فیڈز لوڈ کرنے کے لیے۔",
    realWorldExample: "Fetching the latest crypto prices and displaying them on a dashboard.",
    urduRealWorldExample: "کرپٹو کی تازہ ترین قیمتیں حاصل کرنا اور انہیں ڈیش بورڈ پر دکھانا۔",
    projectCode: `async function fetchCrypto() {\n  console.log("Fetching prices...");\n  const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd");\n  const data = await response.json();\n  console.log(\`Bitcoin Price: $\${data.bitcoin.usd}\`);\n}\n\nfetchCrypto();`,
    urduProjectExplanation: [
      "async فنکشن ہمیں انتظار (await) کرنے کی اجازت دیتا ہے جب تک ڈیٹا نہ آ جائے۔",
      "fetch بیرونی سرور سے رابطہ کرتا ہے۔",
      "json() ڈیٹا کو استعمال کے قابل فارمیٹ میں بدل دیتا ہے۔"
    ]
  },
  {
    id: "storage-json",
    title: "Storage & JSON",
    urduTitle: "اسٹوریج اور JSON (Storage & JSON)",
    description: "Saving data in the browser and converting data formats.",
    urduDescription: "براؤزر میں ڈیٹا محفوظ کرنا اور ڈیٹا فارمیٹس کو تبدیل کرنا۔",
    details: [
      { point: "localStorage: Saves data even after page refresh.", urduPoint: "localStorage: پیج ریفریش ہونے کے بعد بھی ڈیٹا محفوظ رکھتا ہے۔" },
      { point: "JSON.stringify: Converts object to string for saving.", urduPoint: "JSON.stringify: آبجیکٹ کو اسٹور کرنے کے لیے اسٹرنگ میں تبدیل کرتا ہے۔" },
      { point: "JSON.parse: Converts string back to object for using.", urduPoint: "JSON.parse: اسٹرنگ کو دوبارہ آبجیکٹ میں تبدیل کرتا ہے۔" }
    ],
    codeExample: `const user = { name: "Ali" };\nlocalStorage.setItem("user", JSON.stringify(user));\n\nconst savedUser = JSON.parse(localStorage.getItem("user"));`,
    whereToUse: "Saving user preferences (Dark Mode) or shopping cart items.",
    urduWhereToUse: "صارف کی ترجیحات (Dark Mode) یا شاپنگ کارٹ کی اشیاء محفوظ کرنے کے لیے۔",
    realWorldExample: "A 'To-Do List' app that remembers your tasks even if you close the browser.",
    urduRealWorldExample: "ایک 'To-Do List' ایپ جو آپ کے کاموں کو یاد رکھتی ہے چاہے آپ براؤزر بند کر دیں۔",
    projectCode: `const tasks = ["Learn JS", "Build App"];\n// Save to storage\nlocalStorage.setItem("myTasks", JSON.stringify(tasks));\n\n// Retrieve later\nconst saved = JSON.parse(localStorage.getItem("myTasks"));\nconsole.log(\`You have \${saved.length} tasks saved.\`);`,
    urduProjectExplanation: [
      "JSON.stringify آبجیکٹ یا ایرے کو ٹیکسٹ میں بدل دیتا ہے کیونکہ اسٹوریج صرف ٹیکسٹ لیتی ہے۔",
      "JSON.parse اس ٹیکسٹ کو دوبارہ اصلی حالت میں لے آتا ہے۔",
      "اس طرح ڈیٹا براؤزر بند کرنے پر بھی ضائع نہیں ہوتا۔"
    ]
  }
];
