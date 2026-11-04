const JSONdata = {
  name: "Ayush Soni",
  College: "LNCTS",
  Course: "B.Tech",
  Branch: "Cyber Security",
};

const dataReadyToStore = JSON.stringify(JSONdara)

// localStorage.setItem("key", "Value");
localStorage.setItem("MyData", dataReadyToStore)
localStorage.setItem("MuName", "Ayush Soni")
localStorage.setItem("MyCollege", "LNCTS")

    