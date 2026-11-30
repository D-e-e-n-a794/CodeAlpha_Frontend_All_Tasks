const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
document.getElementById("form").addEventListener("submit",e=>{e.preventDefault();
  document.getElementById("msg").textContent="Thanks! Your message is ready to send. Connect this form to Formspree or Netlify Forms to receive it.";e.target.reset()});
