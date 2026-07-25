import {todoItem} from "./todoItemClass.js";
import {DOM} from "./DOMDictionary.js";
import {myDOMHandler, myTodoList} from "./script.js";

export class todoListClass {
    constructor() {
        this.page = "Home";
        // make this.projects a list of objects and then be able
        // to add new objects to any of the different project lists
        // projects here is now just a backup because everything is saved in local storage now and then loaded
        // into projects at the start
        this.projects = [
            {
                name: "Home",
                todoItems: [
                    new todoItem(
                        "Buy Groceries",
                        "Pick up milk, eggs, whole wheat bread, chicken breasts, and avocados.",
                        "2026-06-22",
                        "High"
                    ),
                    new todoItem(
                        "Schedule Dental Appointment",
                        "Call Dr. Smith's office for the routine 6-month cleaning and checkup.",
                        "2026-06-25",
                        "Medium"
                    ),
                    new todoItem(
                        "Car Oil Change",
                        "Take the car to the local service center. Check tire pressure too.",
                        "2026-07-02",
                        "Low"
                    ),
                    new todoItem(
                        "Finish Project Proposal",
                        "Complete the budget section and slide deck for the Q3 planning meeting.",
                        "2026-06-21",
                        "High"
                    ),
                    new todoItem(
                        "Gym Session",
                        "Leg day workout followed by 20 minutes of steady-state cardio.",
                        "2026-06-20",
                        "Medium"
                    ),
                    new todoItem(
                        "Read 2 Chapters",
                        "Continue reading 'Clean Code'. Focus on the naming conventions section.",
                        "2026-06-24",
                        "Low"
                    ),
                    new todoItem(
                        "Pay Electricity Bill",
                        "Log into the utility portal and pay before midnight to avoid late fees.",
                        "2026-06-23",
                        "High"
                    ),
                    new todoItem(
                        "Water Houseplants",
                        "Check the soil moisture of the monstera and snake plant before watering.",
                        "2026-06-21",
                        "Low"
                    ),
                    new todoItem(
                        "Review Pull Requests",
                        "Go through the team's open PRs on GitHub and leave feedback on the auth module.",
                        "2026-06-22",
                        "Medium"
                    ),
                    new todoItem(
                        "Prep Weekly Meals",
                        "Cook brown rice, roast vegetables, and grill chicken for Monday-Friday lunches.",
                        "2026-06-21",
                        "Medium"
                    ),
                ]
            }
        ];
    }
    loadData () {
        //console.log(localStorage.getItem("Projects"));
        this.projects = JSON.parse(localStorage.getItem("Projects"));
    }
    addProject (projectName) {
        this.projects.push(
            {
                name: projectName,
                todoItems: [],
            }
        );
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    removeProject (projectName) {
        for (let i = 0; i < this.projects.length; i++) {
            if (this.projects[i].name === projectName) {
                this.projects.splice(i, 1);
            }
        }
        myDOMHandler.updateSidebar();
        myTodoList.setNewPage("Home");
        myDOMHandler.updateContent(this.getPage());
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    addTodoItems (page) {
        let pageNumber;
        for (let i = 0; i < myTodoList.projects.length; i++) {
            if (myTodoList.projects[i].name === page) {
                pageNumber = i;
            }
        }
        const newTodoItem = new todoItem(DOM.titleInput.value, DOM.descInput.value, DOM.dueDate.value, DOM.priority.value);
        DOM.form.reset();
        DOM.modal.close();
        myTodoList.projects[pageNumber].todoItems.push(newTodoItem);
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    removeTodoItem (objectID, page) {
        let pageNumber;
        for (let i = 0; i < myTodoList.projects.length; i++) {
            if (myTodoList.projects[i].name === page) {
                pageNumber = i;
            }
        }
        for (let i = 0; i < myTodoList.projects[pageNumber].todoItems.length; i++) {
            if (myTodoList.projects[pageNumber].todoItems[i].id === objectID) {
                myTodoList.projects[pageNumber].todoItems.splice(i, 1);
            }
        }
        console.log(myTodoList.getTodoItems());
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    checkTodoItem (id, checked, page) {
        let pageNumber;
        for (let i = 0; i < myTodoList.projects.length; i++) {
            if (myTodoList.projects[i].name === page) {
                pageNumber = i;
            }
        }
        for (let i = 0; i < myTodoList.projects[pageNumber].todoItems.length; i++) {
            if (myTodoList.projects[pageNumber].todoItems[i].id === id && checked === true) {
                myTodoList.projects[pageNumber].todoItems[i].checklist = true;
            } else if (myTodoList.projects[pageNumber].todoItems[i].id === id && checked === false) {
                myTodoList.projects[pageNumber].todoItems[i].checklist = false;
            }
        }
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    setNewPage (page) {
        this.page = page;
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    openPage () {
        if (this.page === "Home") {
            myDOMHandler.updateContent("Home");
        }
        localStorage.setItem("Projects", JSON.stringify(myTodoList.getTodoItems(), null, " "));
    }
    getTodoItems () {
        return this.projects;
    }
    getPage () {
        return this.page;
    }
}