import "./styles.css";
import {todoListClass} from "./todoListClass.js";
import {DOM} from "./DOMDictionary.js";
import {todoItem} from "./todoItemClass.js";
import {DOMHandler} from "./DOMHandlerClass.js";
import {checkForWebStorage} from "./webStorage.js";

export const myTodoList = new todoListClass();
export const myDOMHandler = new DOMHandler();
myTodoList.loadData();
myTodoList.openPage();

// WebStorageAPI : Local Storage
// checkForWebStorage();

// add test projects
// myTodoList.addProject("Daily");
// myTodoList.addProject("Work");
// myTodoList.addProject("Important");
myDOMHandler.updateSidebar();

DOM.addTaskBtn.addEventListener("click", (e) => {
    DOM.modal.showModal();
});
DOM.submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    myTodoList.addTodoItems(myTodoList.getPage());
    myDOMHandler.updateContent(myTodoList.getPage());
});
DOM.closeBtn.addEventListener("click", (e) => {
    DOM.form.reset();
    DOM.modal.close();
});
DOM.addProjectBtn.addEventListener("click", (e) => {
    DOM.addProjectModal.showModal();
});
DOM.addProjectClose.addEventListener("click", (e) => {
    //reset form
    DOM.addProjectForm.reset();
    DOM.addProjectModal.close();
});
DOM.addProjectSubmit.addEventListener("click", (e) => {
    myTodoList.addProject(DOM.addProjectInput.value);
    myDOMHandler.updateSidebar();
    DOM.addProjectForm.reset();
});