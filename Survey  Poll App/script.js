const form = document.getElementById("pollForm");
const resultsDiv = document.getElementById("results");

// Store votes in memory
let votes = {
  React: 0,
  Vue: 0,
  Angular: 0,
  Svelte: 0
};

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const selected = document.querySelector("input[name='option']:checked");

  if (!selected) {
    alert("Please select an option!");
    return;
  }

  // Prevent multiple votes per session
  if (sessionStorage.getItem("voted")) {
    alert("You have already voted!");
    return;
  }

  votes[selected.value]++;
  sessionStorage.setItem("voted", "true");

  showResults();
});

function showResults() {
  resultsDiv.innerHTML = "";

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  for (let option in votes) {
    const percentage = totalVotes === 0 ? 0 :
      ((votes[option] / totalVotes) * 100).toFixed(1);

    const resultItem = document.createElement("div");
    resultItem.classList.add("result-item");

    resultItem.innerHTML = `
      <strong>${option}</strong> - ${votes[option]} votes (${percentage}%)
      <div class="progress">
        <div class="progress-bar" style="width:${percentage}%"></div>
      </div>
    `;

    resultsDiv.appendChild(resultItem);
  }
}