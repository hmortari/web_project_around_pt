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

  setUserAvatar(userAvatar) {
    return fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({
        avatar: userAvatar, //URL QUE O USER VAI COLOCAR NO POPUP
      }),
    }).then(this._handleResponse);
  }

  addCard(name, link) {
    return fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify({
        name,
        link,
      }),
    }).then(this._handleResponse);
  }

  deleteCard(cardId) {
    return fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._headers,
    }).then(this._handleResponse);
  }

  likedCard(cardId, isLiked) {
    return fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "PUT" : "DELETE",
      headers: this._headers,
    }).then(this._handleResponse);

    //    PUT https://around-api.pt-br.tripleten-services.com/v1/cards/:cardId/likes
    // DELETE https://around-api.pt-br.tripleten-services.com/v1/cards/:cardId/likes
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
