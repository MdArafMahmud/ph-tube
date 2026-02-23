console.log("index is connected");
function removeActiveClass(){
  const activeButtons= document.getElementsByClassName("active");
  
  for (let btn of activeButtons){
    btn.classList.remove("active");
  }
}

function loadCategories(){
    // fetch the data
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    // convert promise as json
    .then((res)=>res.json())
    // send data to display
    .then((data)=>displayCategories(data.categories));
}

function displayCategories(categories){
    // get the container(html page er jekhane modify korbo tar id niye asbo)
    const categoryContainer=document.getElementById("category-container");
    // loop operation on array of object
    for(let cat of categories){
        
         // create element
         const categoryDiv = document.createElement("div");
         categoryDiv.innerHTML=`
         <button id="btn-${cat.category_id}" onclick="loadCategoryVideos(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>`;
         // append the element
         categoryContainer.append(categoryDiv);
    }
}


function loadVideos(searchText = ""){
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
    .then((response)=>response.json())
    .then((data) =>{
      removeActiveClass();
      document.getElementById("btn-all").classList.add("active");
      displayVideos(data.videos);
    });
}

const displayVideoDetails=(video)=>{
  console.log(video);
  document.getElementById("video_details").showModal();
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML=`
 <div class="card bg-base-100 image-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      
    </div>
  </div>
</div>
  `;
};

const loadCategoryVideos=(id)=> {
  
  const url = `https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
  console.log(url);
  fetch(url)
  .then((res)=>res.json())
  .then((data)=> {
    removeActiveClass();
    const clickedButton= document.getElementById(`btn-${id}`);
    clickedButton.classList.add("active");
    
    displayVideos(data.category)
  });
};
const loadVideoDetails=(videoId)=>{
  console.log(videoId);
  const url=`https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
  fetch(url)
  .then((res)=>res.json())
  .then((data)=>displayVideoDetails(data.video));
};


const displayVideos=(Videos)=>{
    const videoContainer=document.getElementById("video-container"); //html page theke id niye aschi (jeikhane video show korbo sei position )
    videoContainer.innerHTML="";
    if(Videos.length==0){
      videoContainer.innerHTML=`
      <div class="py-20 col-span-full flex-col flex text-center justify-center items-center">
            <img class="w-[120px]" src="./assets/Icon.png" alt="" srcset="">
            <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
        </div>
      `;
      return;
    }

    // 35-4(5:34)
    Videos.forEach((video)=>{
        console.log(video);
        const videoCard=document.createElement("div");
        
       // (daisy ui theke card copy kore inner html e bosaiche)
        videoCard.innerHTML=`
        <div class="card bg-base-100 ">
  <figure class="relative">
    <img class="w-full h-[150px] object-cover"
      src="${video.thumbnail}"
      alt="Shoes" />
      <span class="absolute bottom-2 right-2 bg-black text-white px-2 text-sm rounded py-1">3hr 5sec ago</span>
  </figure>
  <div class="flex gap-3 px-0 py-5">
   <div class="profile">
    <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-9 rounded-full ring-2 ring-offset-2">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>
   </div>
   <div class="intro">
    <h2 class="text-sm font-semibold">Midnight Serenade</h2>
    <p class="text-sm text-gray-400 flex gap-1">${video.authors[0].profile_name} ${video.authors[0].verified == true ? `<img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw& format=png" alt=""/>` : ``}</p>
    <p class="text-sm text-gray-400">${video.others.views} views</p>
   </div>
  </div>
  <button onclick=loadVideoDetails('${video.video_id}') class="btn btn-block">show Details</button>
</div>
        `
        videoContainer.append(videoCard);
    });
};

document.getElementById("search-input").addEventListener("keyup",(e)=>{
  const input =e.target.value;
  loadVideos(input);
});
loadCategories();
