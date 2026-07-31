// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert("Thank you! Your message has been sent successfully.");

        contactForm.reset();

    });

}
// ================= FAQ =================

document.querySelectorAll(".faq-question").forEach(question=>{

    question.addEventListener("click",()=>{

        const answer=question.nextElementSibling;

        answer.style.display=

        answer.style.display==="block"

        ? "none"

        : "block";

    });

});