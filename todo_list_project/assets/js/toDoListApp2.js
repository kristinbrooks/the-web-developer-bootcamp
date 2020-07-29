// check off specific ToDos when clicked
$('#container').on('click', '.text', function () {  // use on so future lis will get listeners
  $(this).toggleClass('completed');
});

// click on X to delete the item from the list
$('#container').on('click', '.trash', function (event) {
  $(this).parent().fadeOut(500, function () {  // parent of the .trash is #container
    $(this).remove();                          // removes the entry
  });
  event.stopPropagation();                     // stops from bubbling up and triggering other events
});

// add items to list through text input
$('label input').keypress(function (event) {
  if (event.which === 13) {
    if($(this).val() !== '') {
      // grab new text
      let todoText = $(this).val();       // getter
      // clear user entered text
      $(this).val('');              // setter
      // creates a new entry and adds it to the list
      $('#list').append(
        '<div class="entry">' +
        '<div class="trash"><i class="fa fa-trash-alt" aria-hidden="true"></i></div>' +
        '<div class="text">' + todoText + '</div>' +
        '</div>');
      trash();
    }
  }
});

function trash() {
  let entryHeight = $('.entry').first().css('height');
  $('.trash').first().css('line-height', entryHeight);
}
