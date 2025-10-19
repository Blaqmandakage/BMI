const bmiMass = document.querySelector(".js-input-increase-mass");

const bmiHeight = document.querySelector(".js-input-increase-height");

const buttonCalculate = document.querySelector(".js-calcualte");
console.log(buttonCalculate);

const saveData = () => {
  let bmiMassValue = Number(bmiMass.value);
  console.log(bmiMassValue);
  let bmiHeightValue = Number(bmiHeight.value);
  console.log(bmiHeightValue);
  const total = (bmiMassValue / (bmiHeightValue * bmiHeightValue)).toFixed(2);
  console.log(total);
  let jsResult = document.querySelector(".js-result");
  if (total < 20) {
    jsResult.style.background = "yellow";
    jsResult.innerHTML = `According to your BMI (${total}) you are underweight.`;
  } else if (total > 20 && total <= 24.5) {
    jsResult.style.background = "green";
    jsResult.innerHTML = `According to Your BMI (${total}) your weight is within healthy range `;
  } else {
    jsResult.style.background = "red";
    jsResult.innerHTML = `According to your BMI (${total}) you are overweighted`;
  }

  bmiHeight.value = "";
  bmiMass.value = "";
  jsResult.classList.add("result-visibility");
  setTimeout(() => {
    jsResult.classList.remove("result-visibility");
  }, 3500);
};

buttonCalculate.addEventListener("click", saveData);
