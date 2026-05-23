async function predict() {

  let data = {
    age: Number(document.getElementById("age").value),
    sex: Number(document.getElementById("sex").value),
    cp: Number(document.getElementById("cp").value),
    trtbps: Number(document.getElementById("trtbps").value),
    chol: Number(document.getElementById("chol").value),
    fbs: Number(document.getElementById("fbs").value),
    restecg: Number(document.getElementById("restecg").value),
    thalachh: Number(document.getElementById("thalachh").value),
    exng: Number(document.getElementById("exng").value),
    oldpeak: Number(document.getElementById("oldpeak").value),
    slp: Number(document.getElementById("slp").value),
    caa: Number(document.getElementById("caa").value),
    thall: Number(document.getElementById("thall").value)
  };

  try {
    let response = await fetch("https://heart-attack-ucjn.onrender.com/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    let result = await response.json();

    if (result.prediction === 1) {
      document.getElementById("result").innerHTML =
        "⚠ High Risk of Heart Disease";
      document.getElementById("result").style.color = "red";
    } else {
      document.getElementById("result").innerHTML =
        "✅ Low Risk of Heart Disease";
      document.getElementById("result").style.color = "green";
    }

  } catch (error) {
    document.getElementById("result").innerHTML =
      "Error connecting to API";
    document.getElementById("result").style.color = "orange";
  }
}