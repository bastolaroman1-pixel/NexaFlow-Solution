const searchInput= document.querySelector(".search-input")

const searchBtn=document.querySelector (".search-btn")





// searchBtn.addEventListener("click",function (){
//     console.log("Search button clicked");
//     console.log(searchInput.value.trim())
// })



// searchBtn.addEventListener("click",function(){
//     const  searchValue = searchInput.value.trim();
//     if (searchValue==="") {
//         console.log("empty search")
        
//     }

//     else{
//         console.log(`Searching for: ${searchValue}`)
//     }
// })


// objects and array


const notes=[
    {
        title:"Data Structures and Algorithms",
        semester:3,
        branch:"BSc.CSIT",
        faculty:"Computer Science"

    },
    {
        title:"Digital Logic Design",
        semester:2,
        branch:"BSc.CSIT",
        faculty:"Electronics"
    },
    {
title:"Engineering Mathematics",
semester:1,
branch:"BCA",
faculty:"Mathematics"


    },

    {
        title:"Operating Systems",
        semester:4,
        branch:"BSc.CSIT",
        faculty:"Computer Science"
    }

]


notes.forEach(function(note){
    console.log(note.title);
    console.log(note.semester)
    console.log(note.branch)
    console.log(note.faculty)
})


