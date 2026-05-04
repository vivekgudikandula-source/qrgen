let imageBox=document.getElementById("imageBox")
let qrimage=document.getElementById("qrimage")
let qrtext=document.getElementById("qrtext")

function generateqr(){
    if (qrtext.value.length>0){
        qrimage.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Example"+qrtext.value
        imageBox.classList.add("show_img");
    }
    else{
        qrtext.classList.add('error')
        setTimeout(() => {
           qrtext.classList.remove('error') 
        }, 1000);
    }
 

}


async function downloadQR() {
    let qrImage = document.getElementById("qrimage");
    let qrText = document.getElementById("qrtext");
    let imageBox = document.getElementById("imageBox");

    if (qrText.value.trim() === "") {
        alert("Please enter text or URL first!");
        return;
    }

    if (!imageBox.classList.contains("show_img")) {
        alert("Please generate the QR code first!");
        return;
    }

    try {
        const response = await fetch(qrImage.src);
        const blob = await response.blob();

        const url = window.URL.createObjectURL(blob);

        let link = document.createElement("a");
        link.href = url;
        link.download = "qrcode.png";
        link.click();

        // cleanup
        window.URL.revokeObjectURL(url);

    } catch (error) {
        alert("Download failed!");
        console.error(error);
    }
}