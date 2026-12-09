// const searchInput= document.querySelector(".search-input")

// const searchBtn=document.querySelector (".search-btn")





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


// const notes=[
//     {
//         title:"Data Structures and Algorithms",
//         semester:3,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"

//     },
//     {
//         title:"Digital Logic Design",
//         semester:2,
//         branch:"BSc.CSIT",
//         faculty:"Electronics"
//     },
//     {
// title:"Engineering Mathematics",
// semester:1,
// branch:"BCA",
// faculty:"Mathematics"


//     },

//     {
//         title:"Operating Systems",
//         semester:4,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"
//     }

// ]


// notes.forEach(function(note){
//     console.log(note.title);
//     console.log(note.semester)
//     console.log(note.branch)
//     console.log(note.faculty)
// })



// const result =notes.filter(function(note){
//     return note.branch==="BSc.CSIT"
// })


// console.log(result[0].title)
// console.log(result[1].title)
// console.log(result[2].title)



// const semesterNotes=notes.filter(function(note){
//     return note.semester >2 && note.branch==="BSc.CSIT"&& note.title!=="Operating Systems";

    
    
// })

// console.log(semesterNotes)




//mapp

// const numbers=[5,10,15,20,25];

// const result=numbers.map(function(number){
//     return number * 3;

// })

// console.log(result)




// const notes=[
//     {
//         title:"Data Structures and Algorithms",
//         semester:3,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"

//     },
//     {
//         title:"Digital Logic Design",
//         semester:2,
//         branch:"BSc.CSIT",
//         faculty:"Electronics"
//     },
//     {
// title:"Engineering Mathematics",
// semester:1,
// branch:"BCA",
// faculty:"Mathematics"


//     },

//     {
//         title:"Operating Systems",
//         semester:4,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"
//     }

// ]


// const semesterNumber=notes.map(function(note){
//     return note.semester
// })

// console.log(semesterNumber)


// const number=notes.filter(function(note){
//     return note.semester>2 && note.branch==="BSc.CSIT"
// })

// const semesterTitles=number.map(function(semesterTitle){
//     return semesterTitle.title
// })

// console.log(semesterTitles)



//find 


// const result=notes.find(function(note){
//     return note.semester>2 && note.branch==="BSc.CSIT";
// })

// console.log(result)

// const hasAdvancedSubject =notes.every(function(note){
//     return note.branch==="BSc.CSIT"
// })

// console.log(hasAdvancedSubject)





// const numbers=[10,20,30,40];

// const total=numbers.reduce(function(sum,number){
//     return sum+number;
// },0)

// console.log(total)



// const notes=[
//     {
//         title:"Data Structures and Algorithms",
//         semester:3,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"

//     },
//     {
//         title:"Digital Logic Design",
//         semester:2,
//         branch:"BSc.CSIT",
//         faculty:"Electronics"
//     },
//     {
// title:"Engineering Mathematics",
// semester:1,
// branch:"BCA",
// faculty:"Mathematics"


//     },

//     {
//         title:"Operating Systems",
//         semester:4,
//         branch:"BSc.CSIT",
//         faculty:"Computer Science"
//     }

// ]


// const semesterTotal=notes
// .map(function(note){
//     return note.semester
// })
// .reduce(function(sum,number){
//     return sum + number;
// },0)

// console.log(semesterTotal)


// const branchTotal=notes 

// .map(function(note){
//     return note.branch==="BSc.CSIT"
// })

// .reduce(function(sum,number){
//     return sum + number;
// },0)

// console.log(branchTotal)




// const csitNote=notes.find(function(note){
//     return note.branch==="BSc.CSIT"
// })

// console.log(csitNote.title)




// const totalNotes=notes

// .reduce(function(sum,note){
//     if(note.branch==="BCA"){
//         return sum+1
//     }
//     return sum
    
// },0)

// console.log(totalNotes)


// const result =[1,2,3].reduce(function(sum,num){
//     if (num>1){
//         return sum + num
//     }
//     return sum;
// },0)

// console.log(result)