export class Api {
  constructor({ baseUrl, headers }) {
    this._baseUrl = baseUrl;
    this._headers = headers;
  }

  _handleResponse(res) {
    if (res.ok) {
      return res.json();
    }
    // se o servidor retornar um erro, rejeite a promessa
    return Promise.reject(`Error: ${res.status}`);
  }

  getUser() {
    //GET https://around-api.pt-br.tripleten-services.com/v1/users/me
    return fetch(`${this._baseUrl}/users/me`, {
      headers: this._headers,
    }).then(this._handleResponse);
  }

  getInitialCards() {
    return fetch(`${this._baseUrl}/cards`, {
      headers: this._headers,
    }).then(this._handleResponse);
  }

  getInitialData() {
    return Promise.all([this.getUser(), this.getInitialCards()]);
  }

  setUserInfo() {
    return fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        name: "Marie Skłodowska Curie",
        about: "Profissional de Física e Profissional de Química",
      }),
    }).then(this._handleResponse);
  }
}
//.

//PATCH https://around-api.pt-br.tripleten-services.com/v1/users/me

// API TESTER
// fetch("https://around-api.pt-br.tripleten-services.com/v1/users/me", {
//   headers: {
//     authorization: "a670e961-7d6f-4ab2-9fe6-69988c86079d",
//   },
// })
//   .then((res) => res.json())
//   .then((result) => {
//     console.log(result);
//   });
