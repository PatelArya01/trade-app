// Chart.js setup
const ctx = document.getElementById('priceChart').getContext('2d');

// Generate initial fake data
let labels = [];
let data = [];
for(let i = 0; i < 50; i++){
  labels.push(i);
  data.push(50000 + Math.random()*1000 - 500);
}

const priceChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [{
      label: 'Price',
      data: data,
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34,197,94,0.2)',
      tension: 0.3,
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { color: '#f1f5f9' }
    }
  }
});

// Simulate live price updates
setInterval(() => {
  const lastPrice = data[data.length - 1];
  const change = (Math.random() - 0.5) * 200; // simulate change
  const newPrice = lastPrice + change;

  data.push(newPrice);
  data.shift();
  priceChart.update();
}, 1000);

// Fake Buy/Sell buttons
let balance = 10000;
document.querySelector('.buy').addEventListener('click', () => {
  const amount = parseFloat(document.getElementById('amount').value);
  if(amount && balance >= amount){
    balance -= amount;
    document.getElementById('balance').innerText = balance.toFixed(2);
    alert(`Bought ${amount} USDT`);
  }
});
document.querySelector('.sell').addEventListener('click', () => {
  const amount = parseFloat(document.getElementById('amount').value);
  balance += amount || 0;
  document.getElementById('balance').innerText = balance.toFixed(2);
  alert(`Sold ${amount} USDT`);
});
