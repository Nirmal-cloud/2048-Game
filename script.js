var board;
var columns = 4;
var rows = 4;
var score = 0;


window.onload = function(){
    setGame();
}

function setGame(){
    board = [
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0],
        [0,0,0,0]
    ]

    // board = [
    //     [2,2,2,2],
    //     [2,2,2,2],
    //     [4,4,8,8],
    //     [4,4,8,8]
    // ]

    for(let r=0; r< rows; r++){
        for(let c=0; c<columns; c++){
            let tile = document.createElement("div");
            tile.id=r.toString() + "-" + c.toString();
            let num = board[r][c];
            updatetile(tile,num); 
            document.getElementById("board").append(tile);  
        }
    }
    settwo();
    settwo();
}

function hasemptytile(){
    for(let r=0; r< rows; r++){
        for(let c=0; c< columns; c++){
            if(board[r][c] == 0){
                return true;
            }
        }
    }
    return false;
}

function settwo(){
    if(!hasemptytile()){
        return;
    }

    let found = false;
    while(!found){
        let r = Math.floor(Math.random()*rows);
        let c = Math.floor(Math.random()*columns);

        if(board[r][c] == 0){
            board[r][c] = 2;
            let tile = document.getElementById(r.toString()+"-"+c.toString());
            tile.innerText = "2";
            tile.classList.add("x2");
            found = true;
        }
    }
}

function updatetile(tile, num){
    tile.innerText = "";
    tile.classList.value = "";
    tile.classList.add("tile");
    if(num>0){
        tile.innerText = num;
        if(num<= 4096){
            tile.classList.add("x"+num.toString())
        }
        else{
            tile.classList.add("x4096")
        }
    }
}


document.addEventListener("keyup", (e) => {
     if(e.code == "ArrowLeft"){
        slideleft();
        settwo();
     }
     else if(e.code == "ArrowRight"){
        slideright();
        settwo();
     } 
     else if(e.code == "ArrowUp"){
        slideUp();
        settwo();
     } 
     else if(e.code == "ArrowDown"){
        slideDown();
        settwo();
     } 
     document.getElementById("score").innerText = score;
}) 

function filterzero(row){
    return row.filter(num => num != 0);//creat ner array with out zero.
}

function slide(row){
    
    row = filterzero(row);
       
    //slide
    for(let i=0; i< row.length-1; i++){
        if(row[i] == row[i+1]){
            row[i] *= 2;
            row[i+1] = 0;
            score += row[i];
        }
    }
    row = filterzero(row);

    while(row.length < columns){
        row.push(0);
    }

    return row;
}

function slideleft(){
    for(let r=0; r< rows; r++){
        let row = board[r];
        row = slide(row);
        board[r] = row;

        for(let c=0; c< columns; c++){
            let tile = document.getElementById(r.toString()+"-"+c.toString());
            let num = board[r][c];
            updatetile(tile,num);
        }
    }
}


function slideright(){
    for(let r=0; r< rows; r++){
        let row = board[r];
        row.reverse();
        row = slide(row);
        row.reverse();
        board[r] = row;

        for(let c=0; c< columns; c++){
            let tile = document.getElementById(r.toString()+"-"+c.toString());
            let num = board[r][c];
            updatetile(tile,num);
        }
    }
}

function slideUp(){
    for(let c=0; c< columns; c++){
        let row = [board[0][c],board[1][c],board[2][c],board[3][c]];
        row = slide(row);
        // board[0][c] = row[0];
        // board[1][c] = row[1];
        // board[2][c] = row[2];
        // board[3][c] = row[3];

        for(let r=0; r<  rows; r++){
            board[r][c] = row[r];
            let tile = document.getElementById(r.toString()+"-"+c.toString());
            let num = board[r][c];
            updatetile(tile,num);
        }
    }
}

function slideDown(){
    for(let c=0; c< columns; c++){
        let row = [board[0][c],board[1][c],board[2][c],board[3][c]];
        row.reverse();
        row = slide(row);
        row.reverse();
        // board[0][c] = row[0];
        // board[1][c] = row[1];
        // board[2][c] = row[2];
        // board[3][c] = row[3];

        for(let r=0; r<  rows; r++){
            board[r][c] = row[r];
            let tile = document.getElementById(r.toString()+"-"+c.toString());
            let num = board[r][c];
            updatetile(tile,num);
        }
    }
}