function sendData(event) {
  event.preventDefault();
  const formData = {
    nom: document.getElementById("name").value,
    email: document.getElementById("email").value,
    sujet: document.getElementById("subject").value,
    message: document.getElementById("message").value
  };

  fetch("https://script.google.com/macros/s/AKfycbwM07z9SwkSwVuIBCpCeWHLsDmLR8DjFoNzjLeXdrFs6fPbs5uaOoWdp35BYHUjS5zX/exec", {
    method: "POST",
    body: JSON.stringify(formData),
    headers: {
      "Content-Type": "application/json"
    }
  })
  .then(res => res.text())
  .then(data => alert("Message envoyé !"))
  .catch(err => alert("Erreur : " + err));
}
