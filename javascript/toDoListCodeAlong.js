let todos = [];

window.setTimeout(function(){
  let input = prompt('What would you like to do?')

  while(input !== 'quit'){
    //handle input
    if(input === 'list'){
      //print the array
      console.log(todos);
    } else if(input === 'new') {
      //ask for new list item
      let newTodo = prompt('Enter new ToDo');
      //add to array
      todos.push(newTodo);
    }
    //ask again for new input
    input = prompt('What would you like to do?')
  }
  console.log("OK, YOU QUIT THE APP");
},500);
  