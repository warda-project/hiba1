// عرض معلومات كلاب عند الضغط بعد تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    const dogs = [
        { name: "الهاسكي", description: "كلب قوي وجميل يحب الثلج والنشاط." },
        { name: "الجولدن ريتريفر", description: "كلب ذكي وودود ومناسب للعائلات." },
        { name: "الراعي الألماني", description: "كلب شجاع ويستخدم في الشرطة والحراسة." }
    ];

    // ربط كل صورة كلب بالوظيفة
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if(dogs[index]) { // حماية لو عدد البطاقات أكبر أو أقل
                alert(`${dogs[index].name}: ${dogs[index].description}`);
            }
        });
    });
});