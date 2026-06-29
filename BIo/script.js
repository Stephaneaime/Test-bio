const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
            entry.target.style.transition = "all 0.8s ease";
        }
    });
});

document.querySelectorAll(".fade-up").forEach(el=>{
    observer.observe(el);
});