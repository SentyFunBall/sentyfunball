function userRedirect(where) {
    window.location.href = where;
}

document.addEventListener("DOMContentLoaded", async() => {
    //fade in elements
    const reveal = (entries) => {
        entries.forEach((entry) => {
            if(entry.isIntersecting) {
                entry.target.classList.add("visible");
            } 
        });
    };
    const observer = new IntersectionObserver(reveal);
    const reportObserver = new IntersectionObserver(reveal, { rootMargin: "0px 0px -20% 0px" });
    document.querySelectorAll(".result").forEach((el) => observer.observe(el));
    document.querySelectorAll(".results .report-paper").forEach((el) => reportObserver.observe(el));
});