const element = document.querySelector("#document");
const btn = document.querySelector("#btn");


btn.addEventListener("click", (e) => {
    const input = document.querySelector("#partName").value;
    const opt = {
        margin: [5, 2, 2, 2],
        filename: input?input+".pdf":"Specification.pdf",
        image: {
        type: "jpeg",
        quality: 1
        },
        html2canvas: {
        // scale: 2,
        scale: 2,
        useCORS: true,
        scrollX: 0,
        scrollY: 0,
        windowWidth: element.scrollWidth
        },
        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        },
        pagebreak: {
            mode: ["avoid-all", "css", "legacy"]
        }
    };

    e.preventDefault()
    html2pdf().set(opt).from(element).save();

    //location.reload();
});
