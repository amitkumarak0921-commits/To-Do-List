
        //declaring an empty array
        let tasks = JSON.parse(localStorage.getItem("my-tasks")) || [];
        let currentFilter = "all";

        //grabing the html elements we are using 
        let taskInput = document.getElementById("taskInput");
        let prioritySelect = document.getElementById("prioritySelect");
        let addButton = document.getElementById("addButton");
        let errorMsg = document.getElementById("errorMsg");
        let progressFill = document.getElementById("progressFill");
        let progressText = document.getElementById("progessText");
        let footerText = document.getElementById("footerText");
        let taskList = document.getElementById("taskList");
        let emptyMsg = document.getElementById("emptyMsg");

        //adding a task wneh button is clicked
        addButton.addEventListener("click", () => {
            addTask();
        })

        //adding a task also when enter key pressed
        taskInput.addEventListener("keydown", (event) =>{
            if(event.key == "Enter")
            {
                addTask();
            }
        })

        const addTask = () => {
            let text = taskInput.value.trim();

            if(text === "")
            {
                errorMsg.textContent = "Please type a task first!";
                setTimeout(() => {
                    errorMsg.textContent = "";
                }, 2000);
                return;
            }

            let newTask = {
                id: Date.now(),
                text: text,
                priority: prioritySelect.value,
                done: false,
                pinned: false
            };
            //adding newTask to task array
            tasks.unshift(newTask);
        
            saveToStorage();
            taskInput.value = "";
            renderList();
        }
        //working Doned Task
        const toggleDone = (id) => {
            for(let i = 0; i < tasks.length; i++)
            {
                if(tasks[i].id === id)
                {
                    tasks[i].done = !tasks[i].done;
                    break;
                }
            }

            saveToStorage();
            renderList();
        }

        //working with pinned task
        const togglePin = (id) => {
            for(let i = 0; i < tasks.length; i++)
            {
                if(tasks[i].id === id)
                {
                    tasks[i].pinned = !tasks[i].pinned;
                    break;
                }
            }

            saveToStorage();
            renderList();
        }

        //working with delete task;
        const deleteTask = (id)  => {
            let newArray = [];
            for(let i = 0; i < tasks.length; i++)
            {
                if(tasks[i].id !== id)
                {
                    newArray.push(tasks[i])
                }
            }

            tasks = newArray;
            saveToStorage();
            renderList();
        }

        //wprking with clear btn;
        const clearDone = () => {
            let newArray = [];
            for(let i = 0; i < tasks.length; i++)
            {
                if(!tasks[i].done)
                {
                    newArray.push(tasks[i]);
                }
            }

            tasks = newArray;
            saveToStorage();
            renderList();
        }

        //working with filter tabs 
        const setFilter = (name, event) => {
            currentFilter = name;

            //activing which button look active 
            let allButtons = document.querySelectorAll(".filter-btn");
            for(let i = 0; i < allButtons.length; i++)
            {
                allButtons[i].classList.remove("active");
            }
            event.target.classList.add("active");
            
            renderList();
        }

        //rendering the the list to the screen
        const renderList = () => {
            //render the pinned Task
            //sort the pinned tasks 
            let sorted = [];
            for(let i = 0; i < tasks.length; i++)
            {
                if(tasks[i].pinned)
                {
                    sorted.unshift(tasks[i]);
                }
                else{
                    sorted.push(tasks[i]);
                }
            }

            //filter the task based on active tabs
            let visible = [];
            for(let i = 0; i < sorted.length; i++)
            {
                let t = sorted[i];
                if(currentFilter === "active" && t.done){
                    continue;
                }
                if(currentFilter === "done" && !t.done){
                    continue;
                }
                if(currentFilter === "pinned" && !t.pinned){
                    continue;
                }

                visible.push(t);
            }

            taskList.innerHTML = "";

            if(visible.length === 0)
            {
                emptyMsg.style.display = "block";
            }
            else{
                emptyMsg.style.display = "none";
            }

            //building one row per task
            for(let i = 0;i < visible.length; i++)
            {
                let t = visible[i];

                //creating the row div
                let item = document.createElement("div");
                item.className = "task-item" + (t.pinned ? " pinned" : "");

                //creatring the priority dot 
                let dot = document.createElement("div")
                dot.className = "dot dot-" + t.priority;

                //tast-text
                let span = document.createElement("span");
                span.className = "task-text" + (t.done ? " done" : "");
                span.textContent = t.text;

                //done button
                let doneBtn = document.createElement("button");
                doneBtn.className = "btn-done";
                doneBtn.textContent = t.done ? "Undo" : "Done";
                doneBtn.onclick = (function(id) {
                    return function() {toggleDone(id);};
                })(t.id);

                //pin button
                let pinBtn = document.createElement("button");
                pinBtn.className = "btn-pin";
                pinBtn.textContent = t.pinned ? "Unpin" : "Pin";
                pinBtn.onclick = (function(id) {
                    return function() {togglePin(id);};
                })(t.id);

                //delete button
                let delBtn = document.createElement("button");
                delBtn.className = "btn-delete";
                delBtn.textContent = "Delete";
                delBtn.onclick = (function(id) {
                    return function() {deleteTask(id);};
                })(t.id);
            // put everything into the row
            item.appendChild(dot);
            item.appendChild(span);
            item.appendChild(doneBtn);
            item.appendChild(pinBtn);
            item.appendChild(delBtn);
            // add the row to the page
            taskList.appendChild(item);
            } 

                // --- update progress bar ---
        var doneCount  = 0;
        var totalCount = tasks.length;
        for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].done) doneCount++;
        }

        var percent = 0;
        if (totalCount > 0) {
        percent = Math.round((doneCount / totalCount) * 100);
        }
        progressFill.style.width  = percent + "%";
        progressText.textContent  = doneCount + " / " + totalCount + " done";

        // --- update footer text ---
        var remaining = totalCount - doneCount;
        footerText.textContent = remaining + " task" + (remaining !== 1 ? "s" : "") + " remaining";
    }

        
        //saving task to local localStorage
        const saveToStorage = () => {
            localStorage.setItem("my-tasks", JSON.stringify(tasks));
        }
        renderList();    