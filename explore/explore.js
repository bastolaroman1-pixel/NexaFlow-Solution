const notes=[
    {
        title:"Data Structures and Algorithms",
        semester:3,
        branch:"BSc.CSIT",
        faculty:"Computer Science",
        format:"PDF Format"

    },
    {
        title:"Digital Logic Design",
        semester:2,
        branch:"BSc.CSIT",
        faculty:"Electronics",
        format:"PDF Format"
    },
    {
title:"Engineering Mathematics",
semester:1,
branch:"BCA",
faculty:"Mathematics",
format:"PDF Format"


    },

    {
        title:"Operating Systems",
        semester:4,
        branch:"BSc.CSIT",
        faculty:"Computer Science",
        format:"PDF Format"
    }

]








const searchInput=document.querySelector(".search-input")
const searchBtn=document.querySelector(".search-btn")

const notesContainer=document.querySelector(".notes-container")

const branchesCont=document.querySelector(".branches-container")
const semesterCont=document.querySelector(".semester-container")

function displayNotes(noteList){
    notesContainer.innerHTML="";
    if(noteList.length===0){
        notesContainer.innerHTML=`
        <p class="no-results">No notes found </p>
        `
        return 
    }
    noteList.forEach(function(note) {

        notesContainer.innerHTML += `
            <div class="note-card">

                <div class="note-info">
                    <i class="fa-solid fa-file-pdf"></i>
                    <h3>${note.title}</h3>
                    <h4>${note.faculty}</h4>
                       
                </div>

                <div class="note-details">
                    <span>${note.branch}</span>
                    <span>Semester ${note.semester}</span>
                    <span> ${note.format}</span>
                </div>

                <div class="note-action">
                        
                        <button type="button">View Details</button>
                    </div>
            </div>
        `;
    });
}


displayNotes(notes)


searchBtn.addEventListener("click", function() {

    
    const searchValue = searchInput.value.trim().toLowerCase();

    
    if (searchValue === "") {
        displayNotes(notes);
        return;
    }

    
    const results = notes.filter(function(note) {
        return note.title.toLowerCase().includes(searchValue);
    });

    
    displayNotes(results);

    
});

let selectedBranch=""
let selectedSemester=""

let branchesChange=(e)=>{
     selectedBranch= e.target.value
    filterNotes();
}



let changeSemester=(e)=>{
    selectedSemester= Number(e.target.value)
      filterNotes()
}


semesterCont.addEventListener("change",changeSemester);branchesCont.addEventListener("change",branchesChange);


 function filterNotes(){
    if (selectedBranch === "" || selectedSemester === "") {
    return;
}

 const filteredNotes=notes.filter(function(note){
    return note.branch === selectedBranch && note.semester===selectedSemester;
 })
 displayNotes(filteredNotes)
 }

 









