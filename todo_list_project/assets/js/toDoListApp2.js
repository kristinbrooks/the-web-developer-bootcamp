// this version takes code from https://codepen.io/ppalyga/pen/PWBKQd to make the app work with
// entries that are longer than 40 characters


$('#container').on('click', '.text', function () {
  $(this).toggleClass('completed');
});


$('#container').on('click', '.trash', function (event) {
  $(this).parent().fadeOut(500, function () {
    $(this).remove();
  });
  event.stopPropagation();
});


$('label input').keypress(function (event) {
  if (event.which === 13) {
    if($(this).val() !== '') {
      let todoText = $(this).val();
      $(this).val('');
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

// todo: make all trashcans centered properly; make text-wrap shorter so text doesn't move out
//  of box when trash button slides out; make plus and minus icons toggle with fading the input
//  in and out
