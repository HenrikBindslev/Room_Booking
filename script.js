const buildings = [
  { name: "Main Building", rooms: [
      { name: "Conference Hall", capacity: 100, description: "Large hall suitable for meetings, events, and seminars." },
      { name: "Library Reading Room", capacity: 50, description: "Quiet space for study and group work." }
  ]},
  { name: "Technology Wing", rooms: [
      { name: "Computer Lab", capacity: 30, description: "Equipped with computers for training and workshops." },
      { name: "Innovation Hub", capacity: 25, description: "Flexible space for project work and group collaboration." }
  ]}
];

const buildingsContainer = document.getElementById("buildingsContainer");
const modal = document.getElementById("bookingModal");
const modalRoomName = document.getElementById("modalRoomName");
const selectedRoomInput = document.getElementById("selectedRoom");
const bookingForm = document.getElementById("bookingForm");
const timeSlotsContainer = document.getElementById("timeSlotsContainer");
const submitBtn = document.getElementById("submitBtn");
const bookingMessage = document.getElementById("bookingMessage");

// Display rooms
function displayBuildings() {
  buildingsContainer.innerHTML = "";
  buildings.forEach(building => {
    const buildingDiv = document.createElement("div");
    buildingDiv.className = "building";
    let roomsHTML = "";
    building.rooms.forEach(room => {
      roomsHTML += `
      <div class="room">
        <h3>${room.name}</h3>
        <p><strong>Capacity:</strong> ${room.capacity} people</p>
        <p>${room.description}</p>
        <button onclick="openModal('${building.name}', '${room.name}')">Book Now</button>
      </div>`;
    });
    buildingDiv.innerHTML = `<h2>${building.name}</h2><div class="room-list">${roomsHTML}</div>`;
    buildingsContainer.appendChild(buildingDiv);
  });
}

// Open modal
function openModal(buildingName, roomName) {
  modal.style.display = "block";
  modalRoomName.textContent = `Booking: ${roomName}`;
  selectedRoomInput.value = roomName;
  generateTimeSlots();
}

// Close modal
function closeModal() {
  modal.style.display = "none";
  bookingForm.reset();
  bookingMessage.textContent = "";
  modal.selectedSlot = null;
}

// Generate timeslots
function generateTimeSlots() {
  const now = new Date();
  const bookedEnd = new Date(now.getTime() + 6*60*60*1000);
  const slots = [];
  const startSlot = new Date(now); startSlot.setMinutes(0,0,0);
  for(let i=0;i<96;i++){
    const slot = new Date(startSlot.getTime() + i*15*60*1000);
    const hours = slot.getHours().toString().padStart(2,"0");
    const minutes = slot.getMinutes().toString().padStart(2,"0");
    const isBooked = slot >= now && slot <= bookedEnd;
    slots.push({time:`${hours}:${minutes}`, booked:isBooked, date:slot});
  }

  bookingMessage.textContent = `This room is booked until ${bookedEnd.getHours().toString().padStart(2,"0")}:${bookedEnd.getMinutes().toString().padStart(2,"0")}`;
  submitBtn.disabled = true; submitBtn.classList.add("disabled");

  let html = "<div class='time-slots'>";
  slots.forEach((s,index)=>{
    html += `<div class="time-slot ${s.booked ? "booked" : "available"}" ${!s.booked ? `onclick="selectSlot(${index})"` : ""}>${s.time}</div>`;
  });
  html += "</div>";
  timeSlotsContainer.innerHTML = html;
  modal.slots = slots;
}

// Select slot
function selectSlot(index){
  const slot = modal.slots[index];
  modal.selectedSlot = slot;
  const allSlots = timeSlotsContainer.querySelectorAll(".time-slot");
  allSlots.forEach(s=>s.classList.remove("selected"));
  allSlots[index].classList.add("selected");
  submitBtn.disabled = false; submitBtn.classList.remove("disabled");
}

// Booking submission
bookingForm.addEventListener("submit", function(event){
  event.preventDefault();
  if(!modal.selectedSlot){ alert("⚠️ Please select a timeslot first."); return; }
  const room = selectedRoomInput.value;
  const slot = modal.selectedSlot.date;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  alert(`✅ Booking Confirmed!
Room: ${room}
Name: ${name}
Email: ${email}
Date & Time: ${slot.toLocaleString()}`);
  closeModal();
});

window.onclick = function(event){ if(event.target === modal) closeModal(); }
displayBuildings();
