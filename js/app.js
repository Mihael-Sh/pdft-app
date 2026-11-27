const forma =document.getElementById("forma");
const popis=document.getElementById("popis");

let obaveze = JSON.parse(localStorage.getItem("obaveze")) || [];
let urediId = null;
const gumbDodaj = document.getElementById("gumbDodaj");

forma.addEventListener("submit", (e) =>{
    e.preventDefault(); //ZABRANJUJE RELOAD STRANICE KAD SE DODA NOVA STAVKA
        
        const naziv = document.getElementById("naziv").value;
        const P= Number (document.getElementById("p").value);
        const D= Number (document.getElementById("d").value);
        const F= Number (document.getElementById("f").value);
        const T= Number (document.getElementById("t").value);
    
        if (urediId === null) {
        // CREATE
        obaveze.push({ id: Date.now(), naziv, P, D, F, T, zbroj: P + D + F + T });
    } else {
        //UPDATE
        const o = obaveze.find((x) => x.id === urediId);
        o.naziv = naziv;
        o.P = P;
        o.D = D;
        o.F = F;
        o.T = T;
        o.zbroj = P + D + F + T;

        urediId = null;
        gumbDodaj.textContent = "Dodaj";
    }
    
    prikazi();
    spremi();
    forma.reset();
});

function prikazi(){
    popis.innerHTML= "";
    obaveze.sort((a,b) => b.zbroj- a.zbroj);
    obaveze.forEach((o)=>{
        const li= document.createElement("li");
        li.textContent = o.naziv + " zbroj: " + o.zbroj; 

        const gumb = document.createElement("button");
        gumb.textContent = "Obriši";
        gumb.addEventListener("click", () => {
            obrisi(o.id);
        });

        const gumbUredi = document.createElement("button");
        gumbUredi.textContent="Update";
        gumbUredi.addEventListener("click", () =>{
            uredi(o.id);
        });
        li.appendChild(gumbUredi);
        li.appendChild(gumb);
        popis.appendChild(li);
    });
}

//brise samo po id-u koj je sa svime jednak s odabranim objektom
function obrisi(id){
    obaveze =obaveze.filter((o) => o.id !== id);
    //objasni sto ovaj if radi?
    if (urediId === id) {
        urediId = null;
        gumbDodaj.textContent = "Dodaj";
        forma.reset();
    }
    prikazi();
    spremi();
}

function uredi(id) {
    const o = obaveze.find((x) => x.id === id);

    document.getElementById("naziv").value = o.naziv;
    document.getElementById("p").value = o.P;
    document.getElementById("d").value = o.D;
    document.getElementById("f").value = o.F;
    document.getElementById("t").value = o.T;

    urediId = id;
    gumbDodaj.textContent = "Spremi promjene";
    window.scrollTo(0, 0);
}
//funkcija za spremanje na localstorage
function spremi(){
    localStorage.setItem("obaveze", JSON.stringify(obaveze));
}
prikazi();

// TEMA
const gumbTema = document.getElementById("gumbTema");

function postaviTemu(tema) {
    document.documentElement.setAttribute("data-tema", tema);
    gumbTema.textContent = tema === "tamna" ? "Svijetla tema" : "Tamna tema";
    localStorage.setItem("tema", tema);
}

gumbTema.addEventListener("click", () => {
    const trenutna = document.documentElement.getAttribute("data-tema");
    postaviTemu(trenutna === "tamna" ? "svijetla" : "tamna");
});

const sustavTamni = window.matchMedia("(prefers-color-scheme: dark)").matches;
postaviTemu(localStorage.getItem("tema") || (sustavTamni ? "tamna" : "svijetla"));