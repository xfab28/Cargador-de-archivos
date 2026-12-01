const zona_arrastre = document.querySelector(".zona-arrastre");

zona_arrastre.addEventListener("dragover", (e) => {
    e.preventDefault();
    cambiarEstilo(zona_arrastre, "black");
});

zona_arrastre.addEventListener("dragleave", (e) => {
    e.preventDefault();
    cambiarEstilo(zona_arrastre, "#ccc");
});

zona_arrastre.addEventListener("drop", (e) => {
    e.preventDefault();
    cargarArchivo(e.dataTransfer.files[0]);
    cambiarEstilo(zona_arrastre, "#ccc");
});

const cambiarEstilo = (obj, color) => {
    obj.style.border = `2px dashed ${color}`;
};

const cargarArchivo = (ar) => {
    if (ar.type == "text/plain") {
        const readerText = new FileReader();
        readerText.readAsText(ar);
        readerText.addEventListener("load", () => {
            document.querySelector(".zona-carga").textContent = "";
            document.querySelector(".zona-carga").textContent = readerText.result;
        });
    } else if (ar.type == "image/jpeg" || ar.type == "image/png") {
        const readerImage = new FileReader();
        readerImage.readAsDataURL(ar);
        readerImage.addEventListener("load", () => {
            document.querySelector(".zona-carga").innerHTML = "";
            let img = `<img src="${readerImage.result}" alt="imagen-momentanea">`;
            document.querySelector(".zona-carga").innerHTML = img;
        });
    } else if (ar.type == "video/mp4") {
        const readerVideo = new FileReader();
        readerVideo.readAsArrayBuffer(ar);
        readerVideo.addEventListener("progress", (e) => {
            let progreso = Math.round((e.loaded / ar.size) * 100);
            console.log(progreso);
            let barra = `<div class="borde-barra">
                            <div class="barra"></div>
                        </div>`;
            document.querySelector(".zona-carga").innerHTML = barra;
            let barraElement = document.querySelector(".barra");
            barraElement.style.width = `${progreso}%`;
        });
        readerVideo.addEventListener("load", (e) => {
            let video = new Blob([new Uint8Array(e.currentTarget.result)], {type: "video/mp4"});
            let url = URL.createObjectURL(video);
            let videoElement = document.createElement("video");
            videoElement.setAttribute("src", url);
            document.querySelector(".zona-carga").innerHTML = "";
            document.querySelector(".zona-carga").appendChild(videoElement);
            videoElement.play();
        });
    } else {
        document.querySelector(".zona-carga").innerHTML = `Tipo de archivo no admitido: ${ar.type}`;
    }
};

