import {DOM} from "./DOMDictionary.js";
import {myDOMHandler, myTodoList} from "./script.js";

export class DOMHandler {
    updateContent (page) {
        DOM.contents.textContent = "";
        //console.log(myTodoList.projects[0].todoItems);
        // find page number
        let pageNumber;
        for (let i = 0; i < myTodoList.projects.length; i++) {
            if (myTodoList.projects[i].name === page) {
                pageNumber = i;
            }
        }

        myTodoList.projects[pageNumber].todoItems.forEach((object) => {
            const container = document.createElement("div");
            const myTitle = document.createElement("div");
            const checkbox = document.createElement("input");
            const divSplitter1 = document.createElement("div");
            const divSplitter2 = document.createElement("div");
            const deleteBtn = document.createElement("button");
            const detailsBtn = document.createElement("button");
            deleteBtn.textContent = "X";
            detailsBtn.textContent = "Details";
            detailsBtn.classList = "details-btn";
            deleteBtn.classList = "deleteBtn";
            deleteBtn.dataset.id = object.id;
            detailsBtn.dataset.id = object.id;
            checkbox.type = "checkbox";
            checkbox.id = object.id;
            divSplitter2.appendChild(detailsBtn);
            checkbox.classList = "todo-checkbox";
            container.classList = "todo-list-element";
            divSplitter1.classList = "divSplitter1";
            divSplitter2.classList = "divSplitter2";
            myTitle.classList = "titleElement"
            myTitle.textContent = object.title;
            divSplitter1.appendChild(checkbox);
            divSplitter1.appendChild(myTitle);
            container.appendChild(divSplitter1);
            divSplitter2.appendChild(deleteBtn);
            container.appendChild(divSplitter2);
            DOM.contents.appendChild(container);
            // check the right boxes
            if (object.checklist === true) {
                checkbox.checked = true;
                myTitle.style.textDecoration = "line-through";
                myTitle.style.color = "grey";
            }
            checkbox.addEventListener("click", (e) => {
                if (checkbox.checked) {
                    const titleContainer = e.target.parentElement.querySelector(".titleElement");
                    titleContainer.style.textDecoration = "line-through";
                    titleContainer.style.color = "grey";
                    myTodoList.checkTodoItem(e.target.id, true, myTodoList.getPage());
                } else if (!checkbox.checked) {
                    const titleContainer = e.target.parentElement.querySelector(".titleElement");
                    titleContainer.style.textDecoration = "none";
                    titleContainer.style.color = "black";
                    myTodoList.checkTodoItem(e.target.id, false, myTodoList.getPage());
                }
            });
            deleteBtn.addEventListener("click", (e) => {
                myTodoList.removeTodoItem(deleteBtn.dataset.id, myTodoList.getPage());
                this.updateContent(myTodoList.getPage());
            });
            detailsBtn.addEventListener("click", (e) => {
                this.openDetailsModal(detailsBtn.dataset.id, myTodoList.getPage());
            });
        });
    }
    updateSidebar () {
        DOM.projectsList.textContent = "";
        const tempProjects = myTodoList.projects;
        for (let i = 0; i < tempProjects.length; i++) {
            const newProjectContainer = document.createElement("li");
            const newProject = document.createElement("div");
            const deleteProject = document.createElement("div");
            deleteProject.textContent = "X";
            newProject.textContent = tempProjects[i].name;
            newProjectContainer.classList.add("newProjectContainer");
            deleteProject.classList.add("deleteProjectBtn");
            newProjectContainer.appendChild(newProject);
            if (tempProjects[i].name !== "Home") {
                newProjectContainer.appendChild(deleteProject);
            }
            // Select correct sidebar element
            if (tempProjects[i].name === myTodoList.getPage()) {
                newProject.style.fontStyle = "italic";
                deleteProject.style.fontStyle = "italic";
            }
            DOM.projectsList.appendChild(newProjectContainer);
            newProject.addEventListener("click", (e) => {
                myTodoList.setNewPage(tempProjects[i].name);
                myDOMHandler.updateContent(myTodoList.getPage());
                myDOMHandler.updateSidebar();
            });
            deleteProject.addEventListener("click", (e) => {
                const projectToRemove = e.target.parentElement.children[0].textContent;
                if (projectToRemove !== "Home") {
                    myTodoList.removeProject(projectToRemove);
                    myDOMHandler.updateSidebar();
                }
            });
        }
    }
    openDetailsModal (objectID, page) {
        let objectIndex;
        DOM.detailsModalDiv.textContent = "";
        let pageNumber;
        for (let i = 0; i < myTodoList.projects.length; i++) {
            if (myTodoList.projects[i].name === page) {
                pageNumber = i;
            }
        }
        for (let i = 0; i < myTodoList.projects[pageNumber].todoItems.length; i++) {
            if (myTodoList.projects[pageNumber].todoItems[i].id === objectID) {
                objectIndex = i;
            }
        }
        const detailsBtn = document.createElement("button");
        detailsBtn.textContent = "X";
        detailsBtn.classList = "closeTodo";
        detailsBtn.id = "closeDetails";
        DOM.detailsModalDiv.appendChild(detailsBtn);
        const titleDiv = document.createElement("div");
        const descDiv = document.createElement("div");
        const dataDiv = document.createElement("div");
        const priorityDiv = document.createElement("div");
        titleDiv.textContent = myTodoList.projects[pageNumber].todoItems[objectIndex].title;
        descDiv.textContent = myTodoList.projects[pageNumber].todoItems[objectIndex].description;
        dataDiv.textContent = myTodoList.projects[pageNumber].todoItems[objectIndex].dueDate;
        priorityDiv.textContent = myTodoList.projects[pageNumber].todoItems[objectIndex].priority;
        DOM.detailsModalDiv.appendChild(titleDiv);
        DOM.detailsModalDiv.appendChild(descDiv);
        DOM.detailsModalDiv.appendChild(dataDiv);
        DOM.detailsModalDiv.appendChild(priorityDiv);
        DOM.detailsModal.showModal();
        detailsBtn.addEventListener("click", (e) => {
            DOM.detailsModal.close();
        });
    }
}