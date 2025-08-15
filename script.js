document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservationForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("res-name")?.value || "Guest";

    alert(`Thank you, ${name}, for your reservation! We'll get back to you soon.`);
    document.getElementById("confirmation").textContent = `Thank you, ${name}, your reservation is received!`;
    document.getElementById("confirmation").style.display = "block";

    form.reset();
  });
});
