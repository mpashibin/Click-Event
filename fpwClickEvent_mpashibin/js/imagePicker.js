// Author: Mady Pashibin
// Date: 4/29/24
// Purpose: Practice creating and modifying event handlers as well as 
// overriding some of the CSS properties.

//
// Create a class named ImagePicker to contain our code
//
class ImagePicker {

  // Declare/initialize class-level static property variables

  static imageAside = document.querySelector('aside.picText');
  static imagePic = document.getElementById('pic');
  static oldImagePicId = 0;
  static newImagePicId = 0;

  // Create a static method called init() to call
  // on page load.

  static init() {

    // Get a reference to the div id "imageTabs" and store it 
    // in a lexical variable.
    const imageTabsDiv = document.getElementById('imageTabs');

    // Get references to all <img> tags in div#imageTabs and store
    // them in a nodeList.
    const imageTabsList = imageTabsDiv.querySelectorAll('img');

    // Attach event handlers to each image tab using a for loop
    for (const img of imageTabsList) {
      img.onclick = ImagePicker.imageTabClick;
    }

    // Create a mouseenter event listener on the imagePic
    // property’s image that calls a static event handler method of
    // showImageDescription.
    ImagePicker.imagePic.addEventListener('mouseenter', ImagePicker.showImageDescription);

    // Create a mouseleave event listener on the imagePic property’s 
    // image that calls the event handler method of the object named 
    // hideImageDescription.
    ImagePicker.imagePic.addEventListener('mouseleave', ImagePicker.hideImageDescription);

    // Randomly pick one of the 4 soldier images to display initially once the page is loaded

    // Generate a random number using the length of the imageTabsList 
    // node list. 
    const randomIndex = 
      Math.floor(Math.random() * imageTabsList.length);
    const randomImageTab = imageTabsList[randomIndex];
    ImagePicker.newImagePicId = randomImageTab.id;
    const imgPath = randomImageTab.getAttribute('data-soldierpic');
    ImagePicker.imagePic.src = imgPath;

  } // End init()

  // Create a static method to replace the oldImagePicId value with
  // the newImagePicId value. The newImagePicId value should be replaced by the clicked image tab's id value.
  
  static imageTabClick() {

    // Swap old and new image IDs
    const temp = ImagePicker.oldImagePicId;
    ImagePicker.oldImagePicId = ImagePicker.newImagePicId;
    ImagePicker.newImagePicId = this.id;

    // Hide all previous descriptions
    const allDescs = document.querySelectorAll('aside.picText p');
    allDescs.forEach(desc => {
        desc.style.display = 'none';
    });

    // Show current description associated with the image clicked
    const newDesc = document.querySelector(`aside.picText #p${ImagePicker.newImagePicId}`);
    if (newDesc) {
        newDesc.style.display = 'block';
    }

    // Rollover image
    ImagePicker.imagePic.src = this.getAttribute('data-soldierPic');

  } // End imageTabClick()

  // Create a static method to handle mouse enter event listener

  static showImageDescription() {

    // Make the <aside class="picText"> tag fully opaque
    ImagePicker.imageAside.style.opacity = '1';

    // Select the <p> tag whose id value matches “p” plus the 
    // newImagePicId’s integer value and then show the paragraph by 
    // setting its display CSS attribute to a value of “block”.
    document.querySelector(`aside.picText #p${ImagePicker.newImagePicId}`).style.display = 'block';

  } // End showImageDescription

  // Create a static method to handle the mouse leave event listener

  static hideImageDescription() {

    // Make the <aside class=”picText”> tag transparent by setting
    // its opacity style.

    ImagePicker.imageAside.style.opacity = '0';

  } // End hideImageDescription

}

// Call the init() function when our page content has finished loading
window.onload = function() {
  ImagePicker.init();
};
