const form = document.getElementById("hii");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const dob = document.getElementById("dob").value;
    const mobile = document.getElementById("mobile").value;
    const school = document.getElementById("school").value;
    const joining = document.getElementById("joining").value;
    const category = document.getElementById("category").value;

    const photo = document.getElementById("image").files[0];

    const reader = new FileReader();

    reader.onload = function() {

        document.getElementById("preview").src = reader.result;

        const details =
            "Name: " + name + "\n" +
            "Date of Birth: " + dob + "\n" +
            "Mobile No: " + mobile + "\n" +
            "School Name: " + school + "\n" +
            "Joining Date: " + joining + "\n" +
            "Category: " + category;

        const qr = document.getElementById("qrcode");

        qr.innerHTML = "";

        new QRCode(qr, {
            text: details,
            width: 120,
            height: 120
        });

        document.getElementById("card").style.display = "block";

        document.getElementById("but1").style.display = "block";

        document.getElementById("but2").style.display = "block";

        form.style.display = "none";

    };

    if (photo) {
        reader.readAsDataURL(photo);
    }

});


function newcard() {

    form.reset();

    form.style.display = "block";

    document.getElementById("card").style.display = "none";

    document.getElementById("but1").style.display = "none";

    document.getElementById("but2").style.display = "none";

    document.getElementById("qrcode").innerHTML = "";

}