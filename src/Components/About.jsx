import React from 'react'

export default function About() {
  return (
<div className="container my-3">
      <h2 className="text-center">My Todos List</h2>
      <div className="accordion" id="accordionExample">
        
        {/* About the Project */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              About the Project
            </button>
          </h2>
          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
            aria-labelledby="headingOne"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              This is a simple <strong>Todo List Application</strong> built with React. 
              It allows users to add, view, and delete tasks. 
              The todos are saved in <strong>localStorage</strong>, so they remain even after refreshing the page.
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              Features
            </button>
          </h2>
          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
            aria-labelledby="headingTwo"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <ul>
                <li>Add todos with title and description</li>
                <li>Delete todos once they are done</li>
                <li>Data persistence using browser localStorage</li>
                <li>Responsive design with Bootstrap</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Technologies Used */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              Technologies Used
            </button>
          </h2>
          <div
            id="collapseThree"
            className="accordion-collapse collapse"
            aria-labelledby="headingThree"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <ul>
                <li>React.js (functional components + hooks)</li>
                <li>React Router for navigation</li>
                <li>Bootstrap for UI design</li>
                <li>JavaScript (ES6+)</li>
                <li>LocalStorage for saving todos</li>
              </ul>
            </div>
          </div>
        </div>

        {/* How to Use */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingFour">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseFour"
              aria-expanded="false"
              aria-controls="collapseFour"
            >
              How to Use
            </button>
          </h2>
          <div
            id="collapseFour"
            className="accordion-collapse collapse"
            aria-labelledby="headingFour"
            data-bs-parent="#accordionExample"
          >
            <div className="accordion-body">
              <ol>
                <li>Navigate to the Home page.</li>
                <li>Add a todo by entering a title and description.</li>
                <li>View your todo list below the form.</li>
                <li>Click "Delete" when a task is done.</li>
              </ol>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
