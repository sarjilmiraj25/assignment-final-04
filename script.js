// Step-1
let currentTab = "all";
const tabActive = ["bg-blue-900" , "border-navy", "text-white"];
const tabInactive = ["bg-transparent" , "text-state-700" , "text-black" , "border-state-200"]
const allJobsContainer = document.getElementById("all-jobs-container");
const interviewContainer = document.getElementById("interview-container");
const rejectedContainer = document.getElementById("rejected-container");
const emptyJobsSection = document.getElementById("empty-jobs-section");

// Step-2
function switchTab(tab){

const tabs = ["all", "interview", "rejected"];
currentTab = tab;
for (const t of tabs) {
    const tabName = document.getElementById("tab-" + t);
if(t === tab){
   
    tabName.classList.remove(...tabInactive);
    tabName.classList.add(...tabActive)
}
else{
    tabName.classList.add(...tabInactive);
    tabName.classList.remove(...tabActive)
}
}
const lists  = [allJobsContainer , interviewContainer , rejectedContainer  ];
// Step-3
for (const section of lists){
    section.classList.add("hidden");
   
}
if (tab=== "all") {
    allJobsContainer.classList.remove("hidden");
     if(allJobsContainer.children.length < 1);{
        emptyJobsSection.classList.remove("hidden");
    }
}
else if (tab === "interview"){
    interviewContainer.classList.remove("hidden");
     if(interviewContainer.children.length < 1);{
        emptyJobsSection.classList.remove("hidden");
    }

}
else{
    rejectedContainer.classList.remove("hidden");
     if(rejectedContainer.children.length < 1);{
        emptyJobsSection.classList.remove("hidden");
    }
}
 updateCount();
};

// step-4

const  totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const availableCount = document.getElementById("available");


totalCount.innerText = allJobsContainer.children.length

switchTab(currentTab);


// step-5

document.getElementById("jobs-container").addEventListener("click" , function (event) {
 const tapElement = event.target;
 const card = tapElement.closest(".card");
 const status = card.querySelector(".status");
 const parent = card.parentNode;
console.log(parent);
 if(tapElement.classList.contains("interview")){
    // console.log("clicked interview");
    status.innerText = "INTERVIEW";
    interviewContainer.appendChild(card);
    updateCount();
 };
//  Step-6
 if(tapElement.classList.contains("rejected")){
    // console.log("clicked rejected");
     status.innerText = "REJECTED";
    rejectedContainer.appendChild(card);
    updateCount();

 }
 if(tapElement.classList.contains("delete")){
    // console.log("clicked delete");
  parent.removeChild(card);
  updateCount();

 }

 });
//  step-7

 function updateCount(){


    const counts = {
        all: allJobsContainer.children.length,
        interview: interviewContainer.children.length,
        rejected: rejectedContainer.children.length
    };
    totalCount.innerText = counts["all"];
    interviewCount.innerText = counts["interview"];
    rejectedCount.innerText = counts["rejected"];
    availableCount.innerText = counts[currentTab];

    if(counts[currentTab] <1){
    emptyJobsSection.classList.remove("hidden");
 }
 else {
    emptyJobsSection.classList.add("hidden");
 }
 };
//  Final Step
 updateCount();