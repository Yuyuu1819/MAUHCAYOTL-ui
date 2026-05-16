/* A very matcha welcome to you ^.^
   You've got EMAILJS */
emailjs.init(CONFIG.EMAILJS_PUBLIC_KEY);

// Just some DOM stuff yk
const signupForm = document.getElementById("signupForm");
const commentsContainer = document.getElementById("commentsContainer");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const addCommentBtn = document.getElementById("addCommentBtn");
const logoutBtn = document.getElementById("logoutBtn");

// Show 'em comments 
async function loadComments(){
    try{
        const response = await fetch(
            `${CONFIG.API_URL}/comments`
        );
        const comments = await response.json();
        commentsContainer.innerHTML = "";
        comments.forEach(comment => {
            const card = document.createElement("div");
            card.classList.add("comment-card");
            card.innerHTML = `
                <h4>${comment.username}</h4>

                <p>${comment.message}</p>

            `;
            commentsContainer.appendChild(card);
        });
    }catch(error){
        console.error(error);
    }
}

// Load from the start (like laufey) 
loadComments();

// Add comment 
addCommentBtn.addEventListener("click", () => {
    const text = prompt("Escribe tu comentario:");
    if(text){
        comments.push({
            user:"Usuario", text:text
        });
        loadComments();
    }
});

// Load s'more comments 
loadMoreBtn.addEventListener("click", () => {
    comments.push({
        user:"Nuevo usuario", text:"Nuevo comentario cargado."
    });
    loadComments();
});

// Subscribe for more videos ty 
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    // The user data yippie! 
    const email = document.getElementById("email").value;
    const username = document.getElementById("username").value;
    const edad = document.getElementById("edad").value;
    const terms = document.getElementById("terms").checked;
    // Validation (not like the one you're looking for dude) 
    if(!terms){
        alert("Debes aceptar términos y condiciones");
        return;
    }
    // objectifying users (not toxically, just like oop) 
    const userData = {
        email, username, edad
    };

    console.log(userData);
    // Go fetch! 
    try{
        // Backend request 
        const response = await fetch("http://localhost:8080/users", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(userData)
        });

        // We need answers 
        if(response.ok){
            alert("Usuario registrado correctamente");
            // Time for the emailjs to shinee 
            sendEmail(email, username);
            // Test sign up jsjsjs 
            localStorage.setItem("loggedUser", username);
            logoutBtn.classList.remove("hidden");
        }else{ // Smth go wrong?
            alert("Error al registrar usuario");
        }

    }catch(error){ // so like fatal?
        console.error(error);
        alert("No se pudo conectar con el backend");
    }
});

// Time to actually send the mail, or email 
function sendEmail(email, username){
    emailjs.send( 
        CONFIG.EMAILJS_SERVICE_ID,
        CONFIG.EMAILJS_TEMPLATE_ID,
        {
            to_email:email, to_name:username
        }
    ).then(() => {
        console.log("Correo enviado");
    }).catch(error => {
        console.error(error);
    });
}
/* Bye bye birdie */
logoutBtn.addEventListener("click", () => {
    const confirmacion = confirm("¿Deseas cerrar sesión?");
    if(confirmacion){
        localStorage.removeItem("loggedUser");
        logoutBtn.classList.add("hidden");
        alert("Sesión cerrada");
    }
});

/* Metrics type of moment
   Let the clicks raiinn */
document.addEventListener("click", async () => {
    try{
        await fetch("http://localhost:8080/metrics", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                eventType:"CLICK",
                timestamp:new Date()
            })
        });

    }catch(error){ // issues...
        console.log("Error con métricas");
    }
});