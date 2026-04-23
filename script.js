function showFood(mood) {
  let output = "";

  if (mood === "happy") {
    output = "😊 You should try: 🍕 Pizza, 🍦 Ice Cream";
  } else if (mood === "sad") {
    output = "😢 Comfort food: 🍫 Chocolate, 🍜 Noodles";
  } else {
    output = "💪 Healthy choices: 🥗 Salad, 🥤 Smoothie";
  }

  document.getElementById("result").innerHTML = output;
}
