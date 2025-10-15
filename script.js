
// Add this in script.js
const titles = [
  "🔍 Multi Profile Finder",
  "⌛ Loading Profiles...",
  "🚀 Built by JK Nishad"
];
let index = 0;

setInterval(() => {
  document.title = titles[index];
  index = (index + 1) % titles.length;
}, 2000);



const searchBTN =  document.querySelector('#searchBtn')
const userName = document.querySelector('#username')
const content =  document.querySelectorAll(".content")

searchBTN.addEventListener('click',fetchProfile)

async function  fetchProfile() {
 
                
 const uName = userName.value.trim();

  console.log(uName);

  if(!uName)  return alert('please inter valid user Name ')

    content.forEach((elem)=>{
         elem.innerHTML = 'Loading...' 
    })

   try {
    // Fetch all data (GitHub real + mock JSON)
    const [githubRes, instaRes, linkedRes] = await Promise.all([
      fetch(`https://api.github.com/users/${uName}`),
      fetch("data/instagram.json"),
      fetch("data/linkedin.json")
    ]);

    const githubData = await githubRes.json();
    const instaData = await instaRes.json();
    const linkedData = await linkedRes.json();

     renderProfile(uName, githubData, instaData, linkedData);
  } 
    catch(err){
        console.log(err);
        alert('Error Fetching Data ') 
    } 
}

function renderProfile(userName,github,insta,linkedin){

    //  console.log(userName,github,insta,linkedin)

    const gitContent = document.querySelector('#github .content')
    const instContent = document.querySelector('#instagram .content')
    const linkednContent = document.querySelector('#linkedin .content')


    // githubrender 

    gitContent.innerHTML = github.message 
    ? "User NOt Found "
    :`
       <img src="${github.avatar_url}" width="80" height="80" style="border-radius:50%" />
      <p><strong>${github.login}</strong></p>
      <p>Bio: ${github.bio || "N/A"}</p>
      <p>Followers: ${github.followers}</p>
    `;

    // instagram render 

     const instaUser = insta[userName]

     instContent.innerHTML = instaUser
    ? `
      <p>@${instaUser.username}</p>
      <p>Followers: ${instaUser.followers}</p>
      <p>Bio: ${instaUser.bio}</p>
    `
    : "No Instagram data";

    // linkeding render

    const linkedUser = linkedin[userName]

    linkednContent.innerHTML = linkedin 
    ?`
      <p>${linkedUser.name}</p>
      <p>${linkedUser.headline}</p>
      <p>Connections: ${linkedUser.connections}</p>
    `: "No Linkedin Data ";
}



