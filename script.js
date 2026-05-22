const menu = {
  pizza: 12,
  burger: 8,
  pasta: 10,
  salad: 7,
  fries: 4,
  soda: 2
};

const chat = document.getElementById("chat");
const quickReplies = document.getElementById("quickReplies");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");

const cart = [];

function addMessage(text, sender = "bot") {
  const bubble = document.createElement("div");
  bubble.className = `msg ${sender}`;
  bubble.textContent = text;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

function setQuickReplies(options = []) {
  quickReplies.innerHTML = "";
  options.forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.addEventListener("click", () => handleUserMessage(label));
    quickReplies.appendChild(btn);
  });
}

function cartSummary() {
  if (!cart.length) return "Your cart is empty.";
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const items = cart.map((item) => `- ${item.name} ($${item.price})`).join("\n");
  return `Your cart:\n${items}\nTotal: $${total}`;
}

function suggestItem() {
  const items = Object.keys(menu);
  const pick = items[Math.floor(Math.random() * items.length)];
  addMessage(`Suggestion: Try our ${pick} for $${menu[pick]}.`);
}

function showMenu() {
  const text = Object.entries(menu)
    .map(([name, price]) => `- ${name}: $${price}`)
    .join("\n");
  addMessage(`Menu:\n${text}`);
}

function handleOrderText(text) {
  const lower = text.toLowerCase().trim();

  if (lower === "menu") {
    showMenu();
    return;
  }

  if (lower.startsWith("add ")) {
    const item = lower.replace("add ", "");
    if (menu[item] !== undefined) {
      cart.push({ name: item, price: menu[item] });
      addMessage(`${item} added to cart.`);
    } else {
      addMessage("I couldn't find that item. Type 'menu' to see options.");
    }
    return;
  }

  if (lower.startsWith("remove ")) {
    const item = lower.replace("remove ", "");
    const idx = cart.findIndex((c) => c.name === item);
    if (idx !== -1) {
      cart.splice(idx, 1);
      addMessage(`${item} removed from cart.`);
    } else {
      addMessage(`No ${item} found in your cart.`);
    }
    return;
  }

  if (lower === "cart") {
    addMessage(cartSummary());
    return;
  }

  if (lower === "suggest") {
    suggestItem();
    return;
  }

  if (lower === "checkout") {
    if (!cart.length) {
      addMessage("Your cart is empty. Add items before checkout.");
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    addMessage(`Your total is $${total}. Type 'pay' to complete payment.`);
    return;
  }

  if (lower === "pay") {
    if (!cart.length) {
      addMessage("You have no active order right now.");
      return;
    }
    cart.length = 0;
    addMessage("Payment successful. Your order is confirmed. Thank you!");
    return;
  }

  addMessage("Try: menu, add pizza, remove burger, cart, suggest, checkout, pay");
}

function handleUserMessage(text) {
  addMessage(text, "user");
  setTimeout(() => handleOrderText(text), 250);
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (!text) return;
  userInput.value = "";
  handleUserMessage(text);
});

addMessage("Hi! I can take your order, suggest items, and process payment.");
addMessage("Type 'menu' to start, or use quick actions below.");
setQuickReplies(["menu", "suggest", "cart", "checkout"]);