const daysData = [
    {msg:"1. Gün 🎄 Yeni başlangıç!", img:"images/gift1.png"},
    {msg:"2. Gün ❄ Huzur seninle.", img:"images/gift2.png"},
    {msg:"3. Gün 🎁", img:"images/gift3.png"},
    {msg:"4. Gün ✨ .", img:"images/gift4.png"},
    {msg:"5. Gün 💡 İ.", img:"images/gift5.png"},
    {msg:"6. Gün 🌟 I.", img:"images/gift6.png"},
    {msg:"7. Gün 🎉 K.", img:"images/gift7.png"},
    {msg:"8. Gün 🎶 M.", img:"images/gift8.png"},
    {msg:"9. Gün 🍀 Ş.", img:"images/gift9.png"},
    {msg:"10. Gün 🌈 R.", img:"images/gift10.png"},
    {msg:"11. Gün 🕯 S.", img:"images/gift11.png"},
    {msg:"12. Gün 🎊 T.", img:"images/gift12.png"},
    {msg:"13. Gün 🌹 U.", img:"images/gift13.png"},
    {msg:"14. Gün 🎇 V.", img:"images/gift14.png"},
    {msg:"15. Gün 🎆 Y.", img:"images/gift15.png"},
    {msg:"16. Gün 🎀 Z.", img:"images/gift16.png"}, 
    {msg:"17. Gün 🎈 A.", img:"images/gift17.png"},
    {msg:"18. Gün 🎂 B.", img:"images/gift18.png"},
    {msg:"19. Gün 🎁 C.", img:"images/gift19.png"},
    {msg:"20. Gün 🎉 D.", img:"images/gift20.png"},
    {msg:"21. Gün 🎶 E.", img:"images/gift21.png"},
    {msg:"22. Gün 🍀 F.", img:"images/gift22.png"},
    {msg:"23. Gün 🌈 G.", img:"images/gift23.png"},
    {msg:"24. Gün 🕯 Mutlu Noeller!", img:"images/gift24.png"}

];

const calendar = document.getElementById("calendar");

daysData.forEach(dayData => {
    const day = document.createElement("div");
    day.className = "day";

    const box = document.createElement("div");
    box.className = "gift-box";

    const lid = document.createElement("div");
    lid.className = "lid";

    const body = document.createElement("div");
    body.className = "body";

    const content = document.createElement("div");
    content.className = "content";

    // Resim
    const img = document.createElement("img");
    img.src = dayData.img;

    // Mesaj
    const msg = document.createElement("div");
    msg.textContent = dayData.msg;

    content.appendChild(img);
    content.appendChild(msg);

    box.appendChild(lid);
    box.appendChild(body);
    day.appendChild(box);
    day.appendChild(content);
    calendar.appendChild(day);

    let opened = false;
    day.addEventListener("click", () => {
        if(opened) return;
        opened = true;

        // Kutunun dönmesini durdur
        box.style.animation = "none";

        // Kapak açılır
        lid.style.transform = "rotateX(-130deg)";

        // İçerik animasyonlu görünür
        content.style.opacity = 1;
        content.style.animation = "pop 0.6s forwards";

    });
});