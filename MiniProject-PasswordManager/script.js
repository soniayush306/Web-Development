function ClearForm() {
  document.getElementById("websiteName").value = " ";
  document.getElementById("userName").value = " ";
  document.getElementById("password").value = " ";
  document.getElementById("cfPassword").value = " ";
}

function SavePassword() {
  const WB = document.getElementById("websiteName").value.trim();
  const UN = document.getElementById("userName").value.trim();
  const PS = document.getElementById("password").value.trim();
  const CPS = document.getElementById("cfPassword").value.trim();
}
