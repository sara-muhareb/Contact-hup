var contactNameInput = document.getElementById('contactNameInput');
var contactPhoneInput = document.getElementById('contactPhoneInput');
var contactEmailInput = document.getElementById('contactEmailInput');
var contactAddressInput = document.getElementById('contactAddressInput');
var contactGroupInput = document.getElementById('contactGroupInput');
var contactNotesInput = document.getElementById('contactNotesInput');
var favoriteContact = document.getElementById('favoriteContact');
var emergencyContact = document.getElementById('emergencyContact');
var totalNum = document.getElementById('totalNum');
var contactsRow  = document.getElementById('contactsRow');
var modalContent = document.getElementById('modalContent');
var addBtn = document.getElementById('addBtn');
var updateBtn = document.getElementById('updateBtn');
var searchInput = document.getElementById('searchInput');
var updatedContact = 0;
var favConcat = document.getElementById('favConcat');
var noFav = document.getElementById('noFav');
var noEmer = document.getElementById('noEmer');
var modalTitleAdd = document.getElementById('modalTitleAdd');
var modalTitleEdit = document.getElementById('modalTitleEdit');
var emergencyConcat = document.getElementById('emergencyConcat');
var favoritesNum = document.getElementById('favoritesNum');
var emergencyNum = document.getElementById('emergencyNum');
var colors = [
    ['#f65100','#fd9400'] ,
    ['#7d2bfe','#655bff'],
    ['#2475fa','#00b2de'],
    ['#ff00bb','#f486d7'],
    ['#ff0000','#f46d6d'],
    ['#015f9a','#56ade2']
];

var contacts = [];

if(localStorage.getItem('contacts') != null){
  contacts = JSON.parse(localStorage.getItem('contacts'));
displayALLContact(contacts);
displayFavoriteContact();
displayEmergencyContact();
}

function checkInputs(){
  if(contactNameInput.value === "" || contactPhoneInput.value === "" || contactEmailInput.value === "" || contactEmailInput.value === "" || contactAddressInput === ""){
    Swal.fire({
  icon: "error",
  title: "Error",
  text: "Please fill in all the required fields",
});
  return false;
  }
  else{
    return true;
  }
}
function isDuplicatedPhone(){
  for(var i=0 ; i<contacts.length ; i++){
    if(contactPhoneInput.value === contacts[i].phone){
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        text: `A contact with this phone number already exists: ${contacts[i].name}`,
});
      return false;
    }
  }
  return true;
}
//add new contact
function addContact(){
  if(!checkInputs()){
    return;
  }
  if(!isDuplicatedPhone()){
    return;
  }
  //1- get values from inputs
  //2- grouping input values
  var contact = {
    name : contactNameInput.value ,
    phone : contactPhoneInput.value ,
    email : contactEmailInput.value , 
    address : contactAddressInput.value , 
    group : contactGroupInput.value ,
    notes : contactNotesInput.value,
    favorite: favoriteContact.checked,
    emergency: emergencyContact.checked,
    colorIndex : Math.floor(Math.random() * colors.length),
  }
  //3- grouping all contacts
  contacts.push(contact);
  //4- save contacts in local storage
  localStorage.setItem('contacts' , JSON.stringify(contacts)) ;
  displayLastContact(contact);
  //5- clear the form
  clearForm();
  //6- display favorite contact
  displayFavoriteContact();
  displayEmergencyContact();
  //6- display alert
  Swal.fire({
  position: "center",
  icon: "success",
  title: "Contact has been added successfully",
  showConfirmButton: false,
  timer: 1500
});
  // displayTowChar(contact);
  //displayFavorite(contact);
}
//clear form
function clearForm(){
  contactNameInput.value = '';
  contactPhoneInput.value = '';
  contactEmailInput.value = '';
  contactAddressInput.value = '';
  contactNotesInput.value = '';
  contactGroupInput.value = '';
  favoriteContact.checked = false;
  emergencyContact.checked = false;
}
//display tow char
function displayTowChar(contact){
  var res = contact.name.split(' ');
  var firstLetter = res[0].at(0);
  var secondLetter ;
  if(res[1]){
    secondLetter = res[1].at(0);
  } else{
    secondLetter = '';
  }
  var towChar = firstLetter+secondLetter;
  return towChar.toUpperCase();
}

//display last contact in ui
function displayLastContact(contact){
  var firstColor = colors[contact.colorIndex][0];
  var secondColor = colors[contact.colorIndex][1];
  var contactContainer = ` <div class="col-sm-6">
                    <div class="contact bg-white pb-0 overflow-hidden">
                      <div class="p-3">
                        <div class="d-flex gap-3">
                          <div
                            class="letters d-flex justify-content-center align-items-center position-relative"
                            style="background-image: linear-gradient(to top left, ${firstColor}, ${secondColor});"
                          >
                            <span class="fw-semibold">${displayTowChar(contact)}</span>
                            <div class="fav-icon ${contact.favorite ?'d-flex' :'d-none'}">
                              <i class="fa-solid fa-star"></i>
                            </div>
                            <div class="emerg-icon ${contact.emergency ?'d-flex' :'d-none'}">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </div>
                          </div>
                          <div>
                            <h4 class="name fs-6 fw-semibold">${contact.name}</h4>
                            <div class="phone-number d-flex gap-2">
                              <div class="phone-icon">
                                <i class="fa-solid fa-phone"></i>
                              </div>
                              <p class="number">${contact.phone}</p>
                            </div>
                          </div>
                        </div>
                        <div class="my-2 d-flex gap-2">
                          <div class="email-icon">
                            <i class="fa-solid fa-envelope"></i>
                          </div>
                          <p class="email">${contact.email}</p>
                        </div>
                        <div class="my-2 d-flex gap-2">
                          <div class="location-icon">
                            <i class="fa-solid fa-location-dot"></i>
                          </div>
                          <p class="location">${contact.address}</p>
                        </div>
                        <div class="d-flex gap-2">
                          <p class="group ${getGroupClass(contacts[contacts.length-1].group)}"">${contact.group}</p>
                          <p class="em">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                          </p>
                        </div>
                      </div>
                      <div class="footer-icons d-flex justify-content-between">
                        <div class="d-flex gap-2">
                          <a href="tel:+20123456789" class="icons ph-icon">
                            <i class="fa-solid fa-phone"></i>
                          
                          <a
                            href="mailto:test@example.com"
                            class="icons em-icon"
                          >
                            <i class="fa-solid fa-envelope"></i>
                          </a>
                        </div>
                        <div class="d-flex gap-2">
                          <button href="" onclick="toggleButton(${contacts.length-1},'favorite')" class="icons ${contacts[contacts.length-1].favorite ? 'star-icon':'star-icon-regular'}">
                            <i  class="${contacts[contacts.length-1].favorite?'fa-solid':'fa-regular'} fa-star"></i>
                          </button>
                          <button href="" onclick="toggleButton(${contacts.length-1},'emergency')" class="icons 
                          ${contacts[contacts.length-1].emergency ? 'heart-icon':'heart-icon-regular'}">
                            <i class="${contacts[contacts.length-1].emergency ?'fa-solid fa-heart-pulse':'fa-regular fa-heart'}"></i>
                          </button>
                          <button href="" onclick="setFormForUpdate(${contacts.length-1});" class="icons pen-icon" data-bs-toggle="modal"
                          data-bs-target="#exampleModal"> 
                            <i class="fa-solid fa-pen"></i>
                          </button>
                          <button href="" onclick="deletedAlert(${contacts.length-1});" class="icons delete-icon">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>`
  contactsRow.innerHTML += contactContainer;
}

//display all contacts in ui
function displayALLContact(list){
  var container = ``;
  
  for(var i = 0 ; i < list.length ; i++){
    var firstColor = colors[list[i].colorIndex][0];
    var secondColor = colors[list[i].colorIndex][1];
    container += `<div class="col-sm-6">
                    <div class="contact bg-white pb-0 overflow-hidden">
                      <div class="p-3">
                        <div class="d-flex gap-3">
                          <div
                            class="letters d-flex justify-content-center align-items-center position-relative"
                            style="background-image: linear-gradient(to top left, ${firstColor}, ${secondColor});"
                          >
                            <span class="fw-semibold">${displayTowChar(list[i])}</span>
                            <div class="fav-icon ${list[i].favorite ?'d-flex' :'d-none'}">
                              <i class="fa-solid fa-star"></i>
                            </div>
                            <div class="emerg-icon ${list[i].emergency ?'d-flex' :'d-none'}">
                              <i class="fa-solid fa-heart-pulse"></i>
                            </div>
                          </div>
                          <div>
                            <h4 class="name fs-6 fw-semibold">${list[i].name}</h4>
                            <div class="phone-number d-flex gap-2">
                              <div class="phone-icon">
                                <i class="fa-solid fa-phone"></i>
                              </div>
                              <p class="number">${list[i].phone}</p>
                            </div>
                          </div>
                        </div>
                        <div class="my-2 d-flex gap-2">
                          <div class="email-icon">
                            <i class="fa-solid fa-envelope"></i>
                          </div>
                          <p class="email">${list[i].email}</p>
                        </div>
                        <div class="my-2 d-flex gap-2">
                          <div class="location-icon">
                            <i class="fa-solid fa-location-dot"></i>
                          </div>
                          <p class="location">${list[i].address}</p>
                        </div>
                        <div class="d-flex gap-2">
                          <p class="group ${getGroupClass(list[i].group)}" >${list[i].group}</p>
                          <p class="em">
                            <i class="fa-solid fa-heart-pulse"></i> Emergency
                          </p>
                        </div>
                      </div>
                      <div class="footer-icons d-flex justify-content-between">
                        <div class="d-flex gap-2">
                          <a href="tel:+20123456789" class="icons ph-icon">
                            <i class="fa-solid fa-phone"></i>
                          
                          <a
                            href="mailto:test@example.com"
                            class="icons em-icon"
                          >
                            <i class="fa-solid fa-envelope"></i>
                          </a>
                        </div>
                        <div class="d-flex gap-2">
                          <button id="favoriteBtn" onclick="toggleButton(${i},'favorite')" class="icons ${contacts[i].favorite ? 'star-icon':'star-icon-regular'}">
                            <i  class="${contacts[i].favorite?'fa-solid':'fa-regular'} fa-star"></i>
                          </button>
                          <button href="" onclick="toggleButton(${i},'emergency')" class="icons 
                          ${contacts[i].emergency ? 'heart-icon':'heart-icon-regular'} ">
                            <i class="${contacts[i].emergency ?'fa-solid fa-heart-pulse':'fa-regular fa-heart'}"></i>
                          </button>
                          <button  onclick="setFormForUpdate(${i});" class="icons pen-icon" data-bs-toggle="modal"
                          data-bs-target="#exampleModal">
                            <i class="fa-solid fa-pen"></i>
                          </button>
                          <button  onclick="deletedAlert(${i});" class="icons delete-icon">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>`
                  
  }
  contactsRow.innerHTML = container;
   //display total
  totalNum.innerHTML = contacts.length;
}

//delete contact
function deleteContact(deletedIndex){
  //1- get index of deleted contact 
  //2-delete the contact from array
  contacts.splice(deletedIndex , 1);
  //3- delete the contact from local storage
  localStorage.setItem('contacts' , JSON.stringify(contacts));
  //4- delete the contact from ui
  displayALLContact(contacts);
  //5- display Favorite Contact
  displayFavoriteContact();
  displayEmergencyContact();
}
function deletedAlert(index){
  Swal.fire({
  title: "Delete contact ?",
  text: "Are you sure you want to delete rania? This action cannot be undone.",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#c62222",
  cancelButtonColor: "#606773",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
if (result.isConfirmed) {
    deleteContact(index);
    Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success" 
  });}
});

}

//search by contact name or contact phone or contact email
function searchContact(){
  var searchList = [];
  for(var i=0 ; i<contacts.length ; i++){
    if(contacts[i].name.toLowerCase().includes(searchInput.value.toLowerCase()) || contacts[i].phone.toLowerCase().includes(searchInput.value.toLowerCase()) || contacts[i].email.toLowerCase().includes(searchInput.value.toLowerCase())){
      searchList.push(contacts[i]); 
    }
  }
  displayALLContact(searchList);
}

//update contact
function setFormForUpdate(updatedIndex){
  //1- get updated contact
  //2- set input values
  contactNameInput.value = contacts[updatedIndex].name;
  contactPhoneInput.value = contacts[updatedIndex].phone;
  contactEmailInput.value = contacts[updatedIndex].email;
  contactAddressInput.value = contacts[updatedIndex].address;
  contactGroupInput.value = contacts[updatedIndex].group;
  contactNotesInput.value = contacts[updatedIndex].notes;
  favoriteContact.checked = contacts[updatedIndex].favorite;
  emergencyContact.checked = contacts[updatedIndex].emergency;
  //3- hide add btn
  addBtn.classList.replace('d-block','d-none');
  //4- update display btn
  updateBtn.classList.replace('d-none','d-block'); 
  //5-hide add new contact header in modal
  modalTitleAdd.classList.replace('d-block','d-none');
  //6- display Edit Contact header in modal
  modalTitleEdit.classList.replace('d-none','d-block');
  updatedContact = updatedIndex ;
}
function updateContact(updatedContact){
  //1- get index of updated product
  //2- update contact in array
  contacts[updatedContact].name = contactNameInput.value;
  contacts[updatedContact].phone = contactPhoneInput.value;
  contacts[updatedContact].email = contactEmailInput.value;
  contacts[updatedContact].address = contactAddressInput.value;
  contacts[updatedContact].group = contactGroupInput.value;
  contacts[updatedContact].notes = contactNotesInput.value;
  contacts[updatedContact].favorite = favoriteContact.checked;
  contacts[updatedContact].emergency = emergencyContact.checked;
  //3- update contact in local storage
  localStorage.setItem('contacts',JSON.stringify(contacts));
  //4-update contact in ui
  displayALLContact(contacts);
  //5- hide update btn
  updateBtn.classList.replace('d-block','d-none');
  //6- display add btn
  addBtn.classList.replace('d-none','d-block');
  //7-display add new contact header in modal
  modalTitleAdd.classList.replace('d-none','d-block');
  //8- hide Edit Contact header in modal
  modalTitleEdit.classList.replace('d-block','d-none');
  //9- clear form
  clearForm();
  //display Favorite Contact
  displayFavoriteContact();
  displayEmergencyContact();
  //10- display alert
  Swal.fire({
  position: "center",
  icon: "success",
  title: "Updated",
  text: "Concat has been updated successfully",
  showConfirmButton: false,
  timer: 1500
});
}
//display favorite contact
function displayFavoriteContact(){
  var container = ``;
  count = 0;
  for(var i=0 ; i < contacts.length ; i++){
  if(contacts[i].favorite){
    var firstColor = colors[contacts[i].colorIndex][0];
    var secondColor = colors[contacts[i].colorIndex][1];
    container +=` <div
                    class="bg-gray d-flex justify-content-between w-100 align-items-center p-3 mb-2"
                  >
                    <div class="d-flex gap-2">
                      <div
                        class="tow-char d-flex justify-content-center align-items-center"
                        style="background-image: linear-gradient(to top left, ${firstColor}, ${secondColor});"
                      >
                        <span>${displayTowChar(contacts[i])}</span>
                      </div>
                      <div >
                        <h5 class="fw-medium fs-14 m-0 p-0">${contacts[i].name}</h5>
                        <p class="fs-12 fw-normal m-0 p-0">${contacts[i].phone}</p>
                      </div>
                    </div>
                    <div
                      class="tel-icon d-flex justify-content-center align-items-center"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </div>
                  </div>`
  count += 1;
  favoritesNum.innerHTML = count;
    
  }
  
}
if(container !== ''){
    noFav.classList.replace('d-flex', 'd-none');
  }else{
    noFav.classList.replace('d-none', 'd-flex');
  }
favConcat.innerHTML = container;

}
function displayEmergencyContact(){
  var container = ``;
  count = 0;
  for(var i=0 ; i < contacts.length ; i++){
    
  if(contacts[i].emergency){
    var firstColor = colors[contacts[i].colorIndex][0];
    var secondColor = colors[contacts[i].colorIndex][1];
    container += ` <div
                    class="bg-gray d-flex justify-content-between w-100 align-items-center p-3 mb-2"
                  >
                    <div class="d-flex gap-2">
                      <div
                        class="tow-char d-flex justify-content-center align-items-center"
                        style="background-image: linear-gradient(to top left, ${firstColor}, ${secondColor});"
                      >
                        <span>${displayTowChar(contacts[i])}</span>
                      </div>
                      <div>
                        <h5 class="fw-medium fs-14 m-0 p-0">${contacts[i].name}</h5>
                        <p class="fs-12 fw-normal m-0 p-0">${contacts[i].phone}</p>
                      </div>
                    </div>
                    <div
                      class="tel-icon d-flex justify-content-center align-items-center"
                    >
                      <i class="fa-solid fa-phone"></i>
                    </div>
                  </div>`
    count += 1;
    emergencyNum.innerHTML = count;
    
  }
}
if(container !== ''){
    noEmer.classList.replace('d-flex', 'd-none');
  }else{
    noEmer.classList.replace('d-none', 'd-flex');
  }
emergencyConcat.innerHTML = container;
}
//toggle in star Button
function toggleButton(index , checkInput){
  if(checkInput === 'favorite'){
  contacts[index].favorite = !contacts[index].favorite;
  }
  if(checkInput === 'emergency'){
  contacts[index].emergency = !contacts[index].emergency;
  }
  localStorage.setItem('contacts', JSON.stringify(contacts));
  displayALLContact(contacts);
  displayFavoriteContact();
  displayEmergencyContact();
}
function getGroupClass(group){
  if(group === 'Work'){
    return 'work';
  }
  else if(group === 'Family'){
    return 'family';
  }
  else if(group === 'Friends'){
    return 'friends';
  }
  else if(group === 'School'){
    return 'school';
  }
  else
  return 'others';
}

function validateContact(element){
  var regex = {
    contactPhoneInput : /^01[0125][0-9]{8}$/,
    contactEmailInput : /^[^\s@]+@gmail\.com$/
  }
  if(regex[element.id].test(element.value) || element.value === '' ){
    element.nextElementSibling.classList.replace('d-block','d-none');
  }
  else{
    element.nextElementSibling.classList.replace('d-none','d-block');
  }
}
contactPhoneInput.addEventListener('keyup', function(){
  validateContact(contactPhoneInput);
})
contactEmailInput.addEventListener('keyup', function(){
  validateContact(contactEmailInput);
})