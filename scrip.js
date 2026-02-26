function calculateAge() {
  const input = document.getElementById("dob").value;
  const result = document.getElementById("result");

  if (!input) {
    result.innerHTML = "⚠️ Please select your Date of Birth";
    return;
  }

  const dob = new Date(input);
  const today = new Date();

  if (dob > today) {
    result.innerHTML = "❌ Date of Birth cannot be in the future";
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const lastMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    ).getDate();
    days += lastMonth;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.floor((today - dob) / (1000 * 60 * 60 * 24));

  result.innerHTML = `
        🎂 Age: <b>${years}</b> years, <b>${months}</b> months, <b>${days}</b> days <br>
        📅 Total Days Lived: <b>${totalDays}</b> days
    `;
}
