function confirmReservation() {
  const status = document.getElementById("reservation-status");
  status.innerText = "✅ Reservation Confirmed!";
  status.style.color = "green";
  return false;
}

function filterMenu(category) {
  const items = document.querySelectorAll('#menu-items .card');
  items.forEach(item => {
    if (category === 'all') {
      item.style.display = 'flex';
    } else {
      item.style.display = item.classList.contains(category) ? 'flex' : 'none';
    }
  });
}
