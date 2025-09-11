// Select the container
const container = document.querySelector(".container");

// Function to add a workout
function addWorkout() {
  const workout = prompt("Enter your workout (e.g., Push-ups 50 reps):");

  if (workout) {
    // Create a new workout element
    const workoutItem = document.createElement("p");
    workoutItem.textContent = "🏋️ " + workout;
    workoutItem.style.marginTop = "10px";
    workoutItem.style.color = "#00ff99";
    workoutItem.style.fontWeight = "bold";

    // Add it to the container
    container.appendChild(workoutItem);
  }
}

// Function to show fake progress
function viewProgress() {
  alert("📈 Progress: You're getting stronger every day! 💪");
}
