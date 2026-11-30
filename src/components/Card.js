//Classe do Card refatorada
class Card {
  constructor(
    data,
    templateSelector,
    handleImageClick,
    handleDeleteClick,
    handleLikeClick,
  ) {
    this._data = data;
    this._name = data.name;
    this._link = data.link;
    this._templateSelector = templateSelector;
    this._handleImageClick = handleImageClick;
    this._handleDeleteClickCallback = handleDeleteClick;
    this._handleLikedClickCallback = handleLikeClick;
  }

  //Template
  _getTemplate() {
    return document
      .querySelector(this._templateSelector)
      .content.querySelector(".card")
      .cloneNode(true);
  }

  //Handler's
  _handleLikedClick() {
    this._data.isLiked = !this._data.isLiked;

    this._likeBtn.classList.toggle(
      "card__like-button_is-active",
      this._data.isLiked,
      console.log("Card like status:", this._data.isLiked),
    );
    this._handleLikedClickCallback(this._data._id, this._data.isLiked);
  }
  _handleDeleteClick() {
    //console.log("HandleDeleteClick foi clicado!");
    this._handleDeleteClickCallback(this._data._id, this._element);
  }

  //Event Listeners
  _setEventListeners() {
    this._likeBtn.addEventListener("click", () => this._handleLikedClick());
    this._deleteBtn.addEventListener("click", () => this._handleDeleteClick());
    this._cardImage.addEventListener("click", () =>
      this._handleImageClick(this._name, this._link),
    );
  }

  generateCard() {
    this._element = this._getTemplate();
    this._cardTitle = this._element.querySelector(".card__title");
    this._cardImage = this._element.querySelector(".card__image");
    this._likeBtn = this._element.querySelector(".card__like-button");
    this._deleteBtn = this._element.querySelector(".card__delete-button");

    this._cardTitle.textContent = this._name;
    this._cardImage.src = this._link;
    this._cardImage.alt = this._name;
    this._likeBtn.classList.toggle(
      "card__like-button_is-active",
      this._data.isLiked,
    );

    this._setEventListeners();

    return this._element;
  }
}

export { Card };
