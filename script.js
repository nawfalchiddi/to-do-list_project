const frm = document.querySelector('#studentForm');
const inpt = document.querySelector('#studentName');
const firstUl = document.querySelector('#students');
const total = document.querySelector('p');
const btnSubmit = document.getElementById('submit');

let count = 0;
let studentsSave = []; 


//clear button
let buttnThird = document.createElement('button');
buttnThird.textContent = "clear";
frm.appendChild(buttnThird);

//alert style
const redAlert = document.createElement('p');
redAlert.textContent = "Please enter a Task";
redAlert.style.display = 'none';
frm.appendChild(redAlert);
redAlert.style.color = 'red';

//the user is typing text
let paragraph = document.createElement('p');
paragraph.textContent = 'the user is typing...';
paragraph.style.display = 'none';
frm.appendChild(paragraph);

paragraph.style.color = 'green';


// body
document.body.style.display = 'flex';
document.body.style.backgroundColor = 'rgb(253, 234, 220)';
document.body.style.color = 'rgb(1, 113, 112)';
document.body.style.flexDirection = 'column';
document.body.style.textAlign = 'center';
document.body.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';


// input
inpt.style.padding = '1%';
inpt.style.borderRadius = '10px';
inpt.style.border = 'none';
inpt.style.backgroundColor = 'yellow';

//styling both of the buttons in the same time to gain more time 
[btnSubmit, buttnThird].forEach(btn => {
    btn.style.padding = '10px';
    btn.style.borderRadius = '10px';
    btn.style.borderColor = 'yellow';
    btn.style.backgroundColor = 'white';
    btn.style.color = 'lightgreen';
    btn.style.cursor = 'pointer';
});


function renderTask(taskData) {
    
    count++;
    let taskName = "";
    let taskDate = "";
    
    if (typeof taskData === 'object') {
        taskName = taskData.name;
        taskDate = taskData.date;
    } else {
        taskName = taskData;
        taskDate = new Date().toLocaleString('fr-FR', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    }

    let list = document.createElement('li');
    let textSpan = document.createElement('span');
    let rightContainer = document.createElement('div');
    let dateSpan = document.createElement('span');
    let buttnDelete = document.createElement('button');
    let btnTaskFinished = document.createElement('button');


    textSpan.textContent = ` Task ${count}    : ${taskName}`;
    dateSpan.textContent = taskDate;
    buttnDelete.textContent = "cancel the task";
    btnTaskFinished.textContent = "Task done";

    list.style.background = 'beige';
    list.style.padding = '1%';
    list.style.margin = '1%';
    list.style.borderRadius = '10px';
    list.style.display = 'flex';
    list.style.alignItems = 'center';
    list.style.justifyContent = 'space-between';
    textSpan.style.textAlign = 'left';
    rightContainer.style.display = 'flex';
    rightContainer.style.alignItems = 'center';
    rightContainer.style.gap = '10px';
    dateSpan.style.fontSize = '0.85em';
    dateSpan.style.color = 'gray';

//styling both of the buttons in the same time to gain more time 
    [buttnDelete, btnTaskFinished].forEach(btn => {
        btn.style.color = 'orange';
        btn.style.border = 'none';
        btn.style.padding = '5px 10px';
        btn.style.borderRadius = '10px';
        btn.style.cursor = 'pointer';
    });


    rightContainer.appendChild(dateSpan);
    rightContainer.appendChild(buttnDelete);
    rightContainer.appendChild(btnTaskFinished);
    list.appendChild(textSpan);
    list.appendChild(rightContainer);
    firstUl.appendChild(list); 

  //task done
    btnTaskFinished.addEventListener('click', () => {
        if (textSpan.style.textDecoration === 'line-through') {
            textSpan.style.textDecoration = 'none';
            textSpan.style.opacity = '1';
        } else {
            textSpan.style.textDecoration = 'line-through';
            textSpan.style.opacity = '0.5';
        }
    });

//cancel the task and remove it even from the localestorage
    buttnDelete.addEventListener('click', () => {
        list.remove(); 
        
    //from the storage
        let index = studentsSave.findIndex(item => {
            let itemName = (typeof item === 'object') ? item.name : item;
            return itemName === taskName;
        });
        if (index > -1) {
            studentsSave.splice(index, 1);
    }
        

        localStorage.setItem("studentsSaved", JSON.stringify(studentsSave));
        
        count--;

             total.textContent = `Total Tasks : ${count}`;
    });
}




inpt.addEventListener('input', () => {

    redAlert.style.display = 'none';
    
    if (inpt.value !== "" && paragraph.style.display === 'none') {
        paragraph.style.display = 'block'; 
    } else if (inpt.value === "") {
        paragraph.style.display = 'none'; 
    }
});

frm.addEventListener('submit', (event) => {
    event.preventDefault();
    let taskText = inpt.value;

    if (taskText === "") {
        redAlert.style.display = 'block'; 
    } else {
        paragraph.style.display = 'none';
        redAlert.style.display = 'none';
        
     //the date
        let currentDateTime = new Date().toLocaleString('fr-FR', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
        let newTaskObj = { name: taskText, date: currentDateTime };
        
        renderTask(newTaskObj);
        
        studentsSave.push(newTaskObj); 
        localStorage.setItem("studentsSaved", JSON.stringify(studentsSave)); 
        
        total.textContent = `Total Tasks : ${count}`;
        inpt.value = "";
    }
});

buttnThird.addEventListener('click', () => {
    studentsSave = [];
    firstUl.innerHTML = "";
    localStorage.removeItem("studentsSaved");
    count = 0
    total.textContent = `Total Tasks : ${count}`;
});



let getTheSavedItem = localStorage.getItem("studentsSaved");
let convertArray = JSON.parse(getTheSavedItem);

if (convertArray) {
    studentsSave = convertArray
    convertArray.forEach(element => {
        renderTask(element)
    });
};

total.textContent = `Total Tasks : ${count}`