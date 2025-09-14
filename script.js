const boxes = document.querySelectorAll("article.box");
const total = document.getElementById("total_price");
const Bogoform = document.getElementById("bogo-form");

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    boxes.forEach((b) => b.classList.remove("active"));
    box.classList.add("active");

    const price = parseFloat(box.dataset.price);
    total.textContent = price.toFixed(2);

    box.querySelector("input[type='radio']").checked = true;
  });
});


Bogoform.addEventListener("submit", function (e) {
  e.preventDefault();


  const selectedPlan = document.querySelector("input[name='plan']:checked");
  if (!selectedPlan) {
    alert(" Please select atleast one box for submitting.");
    return;
  }

  
  const activeBox = selectedPlan.closest("article.box");

  const selects = activeBox.querySelectorAll("select");
  for (const select of selects) {
    if (!select.value) {
      alert(" Please select  Size and Colour options.");
      select.focus();
      return;
    }
  }
  alert("Your Form submitted successfully");
 
});
