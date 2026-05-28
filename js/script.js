/* A very matcha welcome to you ^.^
   You've got EMAILJS */
emailjs.init(CONFIG.EMAILJS_PUBLIC_KEY);

/* Fake database for comments lol */
let comments = [
    {
        username:"Kirby",
        message:"Me encanta la idea del juego."
    },
    {
        username:"Luis Miguel",
        message:"Una idea novedosa entre tantas apps iguales."
    }
];

// Just some DOM stuff yk
const signupForm = document.getElementById("signupForm");
const commentsContainer = document.getElementById("commentsContainer");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const addCommentBtn = document.getElementById("addCommentBtn");
const logoutBtn = document.getElementById("logoutBtn");

/* Show 'em comments */
async function loadComments(){

    try{

        // Clean previous comments
        commentsContainer.innerHTML = "";

        // Dynamic DOM rendering moment
        comments.forEach(comment => {

            // Creating comment cards
            const card = document.createElement("div");

            card.classList.add("comment-card");

            // Injecting dynamic HTML
            card.innerHTML = `
                <h4>${comment.username}</h4>
                <p>${comment.message}</p>
            `;

            // Adding cards into the container
            commentsContainer.appendChild(card);

        });

    }catch(error){

        console.error(error);

    }

}

/* Load from the start (like laufey) */
loadComments();

/* Add comment */
addCommentBtn.addEventListener("click", () => {

    const text = prompt("Escribe tu comentario:");

    if(text){

        comments.push({

            username:"Usuario",
            message:text

        });

        // Refresh comments dynamically
        loadComments();

    }

});

/* Load s'more comments */
loadMoreBtn.addEventListener("click", () => {

    comments.push({

        username:"Nuevo usuario",
        message:"Nuevo comentario cargado."

    });

    // DOM refresh without reloading page
    loadComments();

});

/* Subscribe for more videos ty */
signupForm.addEventListener("submit", async (e) => {

    // Avoid page refresh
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

        email,
        username,
        edad

    };

    console.log(userData);

    try{

        // Local save simulation
        localStorage.setItem(
            "registeredUser",
            JSON.stringify(userData)
        );

        // Successfull response simulation wuuu
        alert("Usuario registrado correctamente");

        // You've got EmailJS (sending...)
        sendEmail(email, username);

        // Log in simulation
        localStorage.setItem("loggedUser", username);

        // Showing logout button dynamically
        logoutBtn.classList.remove("hidden");

    }catch(error){

        console.error(error);

        alert("Womp womp, ocurrió un error :c");

    }

});

/* Time to actually send the mail, or email */
function sendEmail(email, username){

    emailjs.send(

        CONFIG.EMAILJS_SERVICE_ID,

        CONFIG.EMAILJS_TEMPLATE_ID,

        {
            to_email:email,
            to_name:username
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

        console.log("Click registrado");

    }catch(error){

        console.log("Error con métricas");

    }

});