class AmbiancePage {

constructor(){

this.scenes=[];
this.devices=[];

this.init();

}

init(){

this.loadDevices();
this.loadScenes();
this.setupTabs();
this.setupModal();

}

/* LOAD DEVICES */

loadDevices(){

fetch("http://localhost:8080/api/devices")

.then(res=>res.json())

.then(data=>{

this.devices=data;

this.renderDeviceCheckboxes();

})

.catch(()=>{

this.devices=[
{name:"Living Room Light"},
{name:"Kitchen AC"},
{name:"Bedroom Fan"},
{name:"TV"}
];

this.renderDeviceCheckboxes();

});

}

renderDeviceCheckboxes(){

const container=document.getElementById("devicesPreview");

container.innerHTML=this.devices.map(device=>`

<label style="display:block;margin:6px 0">
<input type="checkbox" value="${device.name}">
${device.name}
</label>

`).join("");

}

/* LOAD AMBIANCE */

loadScenes(){

this.scenes=[

{id:1,name:"Movie Night",type:"mood",active:false,devices:["TV"],schedule:"21:00"},

{id:2,name:"Good Morning",type:"routine",active:true,devices:["Kitchen AC"],schedule:"07:00"}

];

this.renderScenes();

}

/* TABS FILTER */

setupTabs(){

document.querySelectorAll(".tab-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

const tab=btn.dataset.tab;

if(tab==="all"){

this.renderScenes();

}

if(tab==="active"){

this.renderScenes(this.scenes.filter(s=>s.active));

}

if(tab==="inactive"){

this.renderScenes(this.scenes.filter(s=>!s.active));

}

});

});

}

/* RENDER CARDS */

renderScenes(list=this.scenes){

const container=document.getElementById("scenesGrid");

container.innerHTML=list.map(scene=>`

<div class="scene-card">

<div class="scene-icon">${this.getSceneIcon(scene.type)}</div>

<div class="scene-name">${scene.name}</div>

<div class="scene-type">${scene.type}</div>

<div class="scene-status ${scene.active?"status-active":"status-inactive"}">
${scene.active?"Active":"Inactive"}
</div>

<div style="font-size:12px;margin-top:6px">
⏰ ${scene.schedule || "No Schedule"}
</div>

<button class="scene-btn" onclick="ambience.toggleScene(${scene.id})">
${scene.active?"Deactivate":"Activate"}
</button>

</div>

`).join("");

this.updateStats();

}

/* ICONS */

getSceneIcon(type){

const icons={
mood:"🎨",
routine:"🌅",
automation:"🤖"
};

return icons[type] || "✨";

}

/* ACTIVATE / DEACTIVATE */

toggleScene(id){

const scene=this.scenes.find(s=>s.id===id);

if(!scene) return;

scene.active=!scene.active;

this.renderScenes();

}

/* MODAL */

setupModal(){

document.getElementById("addSceneBtn").addEventListener("click",()=>{

document.getElementById("addSceneModal").classList.add("active");

});

document.getElementById("cancelScene").addEventListener("click",()=>{

document.getElementById("addSceneModal").classList.remove("active");

});

document.getElementById("modalClose").addEventListener("click",()=>{

document.getElementById("addSceneModal").classList.remove("active");

});

document.getElementById("saveScene").addEventListener("click",()=>{

this.createScene();

});

}

/* CREATE NEW AMBIANCE */

createScene(){

const name=document.getElementById("sceneName").value;

const type=document.getElementById("sceneType").value;

const schedule=document.getElementById("sceneSchedule").value;

const selectedDevices=[...document.querySelectorAll("#devicesPreview input:checked")]

.map(cb=>cb.value);

if(!name){

alert("Enter ambiance name");

return;

}

const newScene={

id:Date.now(),
name:name,
type:type,
devices:selectedDevices,
schedule:schedule,
active:false

};

this.scenes.unshift(newScene);

document.getElementById("addSceneModal").classList.remove("active");

document.getElementById("sceneName").value="";
document.getElementById("sceneSchedule").value="";

this.renderScenes();

}

/* UPDATE STATS */

updateStats(){

const active=this.scenes.filter(s=>s.active).length;

document.getElementById("sceneStats").textContent=

`${this.scenes.length} Ambiance • ${active} Active`;

}

}

const ambience=new AmbiancePage();

document.addEventListener("DOMContentLoaded",()=>ambience);