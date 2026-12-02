//1.Imports
import { Card } from "../components/Card.js";
import { FormValidator } from "../components/FormValidator.js";
import {
  Popup,
  PopupWithImage,
  PopupWithForm,
  PopupWithConfirmation,
} from "../components/Popup.js";
import { Section } from "../components/Section.js";
import { UserInfo } from "../components/UserInfo.js";
import { validationConfig } from "../utils/constants.js";
import { Api } from "../components/Api.js";

//2. Seletores
//Avatar Icon
const avatarIcon = document.querySelector(`.profile__image`);

//Cards Container
const cardsContainer = document.querySelector(".cards__list");
//Botões para iniciar ações
const editProfileBtn = document.querySelector(".profile__edit-button");
const avatarEditBtn = document.querySelector(".profile__avatar-editBtn");
const newCardBtn = document.querySelector(".profile__add-button");
//Elementos de Formulario
const editFormElement = document.querySelector("#edit-profile-form");
const avatarFormElement = document.querySelector("#edit-avatar-form");
const newCardFormElement = document.querySelector("#new-card-form");
let section;

//3. Instancias de Classes
//Definir onde pegar as informações de perfil
const profileData = new UserInfo({
  nameSelector: ".profile__title",
  jobSelector: ".profile__description",
});

//6. API's
const api = new Api({
  baseUrl: "https://around-api.pt-br.tripleten-services.com/v1",
  headers: {
    authorization: "a670e961-7d6f-4ab2-9fe6-69988c86079d",
    "Content-Type": "application/json",
    //method não precisa ser declarado porque é GET por padrão
  },
});

api
  .getInitialData()
  .then(([userData, initialCards]) => {
    //Dados do User
    profileData.setUserInfo({
      name: userData.name,
      job: userData.about,
    });
    avatarIcon.src = userData.avatar;

    //Dados dos Cards
    section = new Section(
      {
        items: initialCards,
        renderer: (item) => {
          // cria um card para cada item de InitialCards
          const cardElement = createCard(item);
          //Adiciona cada card no Container
          section.addItem(cardElement);
        },
      },
      cardsContainer,
    );

    section.renderItems();
  })
  .catch((err) => {
    console.log(err);
  });

let selectedCardId = null;
let selectedCardElement = null;

//Image Popup
const imagePop = new PopupWithImage("#image-popup");
imagePop.setEventListeners();
function handleImageClick(name, link) {
  imagePop.open(name, link);
}
function handleDeleteClick(cardId, cardElement) {
  selectedCardId = cardId;
  selectedCardElement = cardElement;
  //console.log("Card ID to delete:", selectedCardId);
  deleteCardPop.open();
}
function deleteCard() {
  api
    .deleteCard(selectedCardId)
    .then(() => {
      selectedCardElement.remove();
      deleteCardPop.close();
    })
    .catch((err) => {
      console.log(err);
    });
}

//Delete Card Popup
const deleteCardPop = new PopupWithConfirmation(
  "#deleteCard-popup",
  deleteCard,
);
deleteCardPop.setEventListeners();

function handleLikeClick(cardId, isLiked) {
  api.likedCard(cardId, isLiked).catch((err) => {
    console.log(err);
  });
}

//Cria um card a partid de "data" e Renderiza.
function createCard(data) {
  const card = new Card(
    data,
    "#card-template",
    handleImageClick,
    handleDeleteClick,
    handleLikeClick,
  );
  return card.generateCard();
}

//Edit Profile Popup
//Cria o popup e renderiza as informações
const editProfile = new PopupWithForm("#edit-popup", (formData) => {
  return (
    api
      //So formata os dados de job=about que é o que a API recebe
      .setUserInfo({
        name: formData.name,
        about: formData.job,
      })
      .then((userData) => {
        profileData.setUserInfo({
          name: userData.name,
          job: userData.about,
        });

        editProfile.close();
      })
      .catch((err) => {
        console.log(err);
      })
  );
  console.log(formData.name, formData.job);
});

editProfile.setEventListeners();

//New Card Popup
const newCardPop = new PopupWithForm("#new-card-popup", (data) => {
  //cardData serve para "formatar" o nome que vem do form pro que eu defini
  console.log("FORMULÁRIO ENVIADO", data);
  const cardData = {
    name: data["place-name"],
    link: data.link,
  };

  return api
    .addCard(cardData.name, cardData.link)
    .then((savedcard) => {
      const cardElement = createCard(savedcard);

      section.addItem(cardElement);

      newCardPop.close();
    })
    .catch((err) => {
      console.log(err);
    });
});

newCardPop.setEventListeners();

//4. Validadores
//criar validador no Formulario + Ativar validador
const editValidator = new FormValidator(validationConfig, editFormElement);
editValidator.setEventListeners();

const newCardValidator = new FormValidator(
  validationConfig,
  newCardFormElement,
);
newCardValidator.setEventListeners();

const avatarValidation = new FormValidator(validationConfig, avatarFormElement);
avatarValidation.setEventListeners();

//5. Inicialização (render)
newCardBtn.addEventListener("click", () => {
  newCardValidator.resetValidation();
  newCardPop.open();
});

editProfileBtn.addEventListener("click", () => {
  //Informação atual do usuario
  const userData = profileData.getUserInfo();
  editProfile.setInputValues(userData);
  editValidator.resetValidation();
  editProfile.open();
});

const avatarEdit = new PopupWithForm("#edit-avatar-popup", (formData) => {
  console.log("FORMULÁRIO RECEBIDO", formData);

  return api
    .setUserAvatar(formData.avatar)
    .then((userData) => {
      avatarIcon.src = userData.avatar;

      avatarEdit.close();

      console.log("Dados Validados,popup fechado");
    })
    .catch((err) => {
      console.log(err);
    });
});

avatarEdit.setEventListeners();
avatarEditBtn.addEventListener("click", () => {
  //Pega as infos e coloca no placeholder
  avatarEdit.setInputValues({ avatar: avatarIcon.src });
  avatarValidation.resetValidation();
  avatarEdit.open();
  console.log("Avatar Edit foi aberto!");
});
