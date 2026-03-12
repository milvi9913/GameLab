let cookies = 0;
let clickPower = 1;
let autoClickers = 0;
let autoInterval = null;

const cookieCountSpan = document.getElementById('cookieCount');
const cookieImage = document.getElementById('cookieImage');
const buyClickBtn = document.getElementById('buyClickUpgrade');
const buyAutoBtn = document.getElementById('buyAutoUpgrade');
const resetBtn = document.getElementById('resetBtn');

let clickUpgradeCost = 10;
let autoUpgradeCost = 50;

function updateDisplay() {
  cookieCountSpan.textContent = Math.floor(cookies);
  buyClickBtn.disabled = cookies < clickUpgradeCost;
  buyAutoBtn.disabled = cookies < autoUpgradeCost;
}

cookieImage.addEventListener('click', () => {
  cookies += clickPower;
  updateDisplay();
});

buyClickBtn.addEventListener('click', () => {
  if (cookies >= clickUpgradeCost) {
    cookies -= clickUpgradeCost;
    clickPower += 1;
    clickUpgradeCost = Math.floor(clickUpgradeCost * 1.5);
    buyClickBtn.textContent = `Купить (${clickUpgradeCost} печенек)`;
    updateDisplay();
  }
});

buyAutoBtn.addEventListener('click', () => {
  if (cookies >= autoUpgradeCost) {
    cookies -= autoUpgradeCost;
    autoClickers += 1;
    autoUpgradeCost = Math.floor(autoUpgradeCost * 1.6);
    buyAutoBtn.textContent = `Купить (${autoUpgradeCost} печенек)`;
    updateDisplay();

    if (!autoInterval) {
      autoInterval = setInterval(() => {
        cookies += autoClickers;
        updateDisplay();
      }, 1000);
    }
  }
});

resetBtn.addEventListener('click', () => {
  cookies = 0;
  clickPower = 1;
  autoClickers = 0;
  clickUpgradeCost = 10;
  autoUpgradeCost = 50;
  buyClickBtn.textContent = `Купить (${clickUpgradeCost} печенек)`;
  buyAutoBtn.textContent = `Купить (${autoUpgradeCost} печенек)`;
  if (autoInterval) {
    clearInterval(autoInterval);
    autoInterval = null;
  }
  updateDisplay();
});

updateDisplay();