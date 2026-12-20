function addMovie() {
    var movieTitle = document.getElementById("inputTitle").value;
    var movieYear = document.getElementById("inputYear").value;
    var movieActors = document.getElementById("inputActors").value;
    if (movieTitle == "") {
        alert("Movie title cannot be empty");
        return console.log("Empty title");
    }
    if (movieYear == "") {
        alert("Movie year cannot be empty");
    return;
    }
    if (movieActors == "") {
        alert("Movie actors cannot be empty");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li);
    document.getElementById("inputTitle").value  = "";
    document.getElementById("inputYear").value = "";
    document.getElementById("inputActors").value = "";
    console.log("Add movie");
    alert("Add movie:" + movieTitle +" "+ movieYear +" "+ movieActors);
}

function deleteMovie() {
    var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
    for (var i=0; i<checkedBoxes.length; i++) {
        document.getElementById("moviesList").removeChild(checkedBoxes[i].parentNode)
        alert("Deleted selected movie")    
    }
    
}