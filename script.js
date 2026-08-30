window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("generate").addEventListener("click", async () => {
    const goal = document.getElementById("goal").value;
    const languages = document.getElementById("languages").value;
    const dsa = document.getElementById("dsa").value;
    const projects = document.getElementById("projects").value;
    const output = document.getElementById("output");
    const loading = document.getElementById("loading");

    if (!goal.trim()) {
      alert("Please enter your goal.");
      return;
    }

    loading.style.display = "block";
    output.innerText = "";

    try {
      const response = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, languages, dsa, projects }),
      });

      const data = await response.json();
      loading.style.display = "none";

      if (data.plan) {
        output.innerText = data.plan;
      } else {
        output.innerText = "⚠️ Failed to generate plan.";
      }
    } catch (err) {
      loading.style.display = "none";
      output.innerText = "❌ Error: " + err.message;
    }
  });
});

