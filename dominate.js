document
  .getElementById("dominate-btn")
  .addEventListener("click", function (event) {
    event.preventDefault;

    const input = getInputById("dominate-input");

    if (input === input) {
      const mainMoney = getTextById("main-money");
      const balance = mainMoney - input;
      const donateAmonut = getTextById("donate-amount");
      const newBalance = donateAmonut + input;
      if (balance < 0) {
        alert("You do not have money. Please try again.");
        return;
      }
      document.getElementById("main-money").innerText = balance;
      document.getElementById("donate-amount").innerText = newBalance;
      return alert("Successfuly your money added.");
    } else {
      alert("Your valid input is not an number. Please try again.");
    }
  });

// btn
document.getElementById("dona-btn").addEventListener("click", function () {
  const btn = getBtnById("dona-btn");
});
document.getElementById("histoty-btn").addEventListener("click", function () {
  const btn = getBtnById("histoty-btn");
});

// blog
document.getElementById("blog").addEventListener("click", function () {
  window.location.href = "blog.html";
});

// history btn
document.getElementById("histoty-btn").addEventListener("click", function () {
  window.location.href = "history.html";
});
