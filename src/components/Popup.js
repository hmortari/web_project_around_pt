class Popup {
  constructor(popSelector) {
    this._popup = document.querySelector(popSelector);
    //"Prende" a referencia de Popup quando usar a função de callBack.
    this._handleEscClose = this._handleEscClose.bind(this);
  }

  open() {
    this._popup.classList.add("popup_is-opened");
    document.addEventListener("keydown", this._handleEscClose);
  }

  close() {
    this._popup.classList.remove("popup_is-opened");
    document.removeEventListener("keydown", this._handleEscClose);
  }

  _handleEscClose(evt) {
    //Fechar clicando em "ESC"
    if (evt.key === "Escape") {
      this.close();
    }
  }

  setEventListeners() {
    //Fechar no X
    const closeBtn = this._popup.querySelector(".popup__close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        this.close();
      });
    }

    //Fechar clicando fora do POPUP
    this._popup.addEventListener("mousedown", (evt) => {
      if (evt.target === evt.currentTarget) {
        this.close();
      }
    });
  }
}

class PopupWithImage extends Popup {
  constructor(popSelector) {
    super(popSelector);
    this._name = this._popup.querySelector(".popup__caption");
    this._image = this._popup.querySelector(".popup__image");
  }

  open(name, link) {
    this._name.textContent = name;
    this._image.alt = name;
    this._image.src = link;

    super.open();
  }
}

class PopupWithForm extends Popup {
  constructor(popSelector, formSubmit) {
    super(popSelector);
    this._formElement = this._popup.querySelector(".popup__form");
    this._formInputs = this._formElement.querySelectorAll(".popup__input");
    this._formSubmit = formSubmit;
    this._submitBtn = this._formElement.querySelector(".popup__button");
    this._submitBtnText = this._submitBtn.textContent;
  }

  _getInputValues() {
    const inputList = {}; //cria um objeto para ser preenchido com os inputs

    this._formInputs.forEach((input) => {
      inputList[input.name] = input.value;
    });
    return inputList;
  }

  setInputValues(data) {
    this._formInputs.forEach((input) => {
      input.value = data[input.name];
    });
  }

  close() {
    this._formElement.reset();
    super.close();
  }

  setEventListeners() {
    super.setEventListeners();

    this._formElement.addEventListener("submit", (evt) => {
      evt.preventDefault();

      const inputList = this._getInputValues();
      //Formatar o botão e deixa ele bloqueado
      this._submitBtn.disabled = true;
      this._submitBtn.textContent = "Salvando...";
      this._formSubmit(inputList)
        .catch((err) => {
          console.log(err);
        })
        .finally(() => {
          //Formatar o botão e deixa ele bloqueado
          this._submitBtn.disabled = false;
          this._submitBtn.textContent = this._submitBtnText;
        });
    });
  }
}

class PopupWithConfirmation extends Popup {
  constructor(popSelector, formSubmit) {
    super(popSelector);
    this._formElement = this._popup.querySelector(".popup__form");
    this._formInputs = this._formElement.querySelectorAll(".popup__input");
    this._formSubmit = formSubmit;
  }

  open() {
    super.open();
  }

  close() {
    this._formElement.reset();
    super.close();
  }

  setEventListeners() {
    super.setEventListeners();

    this._formElement.addEventListener("submit", (evt) => {
      evt.preventDefault();
      this._formSubmit();
      console.log("Formulário de confirmação enviado");
    });
  }
}

export { Popup, PopupWithImage, PopupWithForm, PopupWithConfirmation };
