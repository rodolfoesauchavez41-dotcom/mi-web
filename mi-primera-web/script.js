
//let respuestas = {};
//let totalvotos = 0;



// function enviar() {
    
    
 //   let opcion =
 //document.getElementById("opcion").value;

// if (opcion === "") {
//    alert("SELECCIONA UNA OPCION");
   // return;
// }

// if (respuestas[opcion]) {
 //   respuestas[opcion]++;
// }
// else {
   // respuestas[opcion] = 1;
// }



// respuestas.push(opcion);
// totalvotos++;
// mostrarRespuestas();
//}

// function mostrarRespuestas() {
//    let lista =
// document.getElementById("lista");
   // let contador = 
   // document.getElementById("contador");
   // lista.innerHTML = "";

   // contador.innerText = totalvotos;
   // respuestas.length;

   // for (let i = 0; i < respuestas.length; i++) {
   //     lista.innerHTML += "<li>" + respuestas[i] + "</li>";
        
  //  }
//}


//let respuestas =
//JSON.parse(localStorage.getItem("respuestas")) || [];

//mostrarRespuestas();

//function enviar() {
//   let opcion =
// document.getElementById("opcion").value;

//   if (opcion === "") {
//      alert("SELECCIONA UNA OPCION");
//      return;
 //  }
// respuestas.push(opcion);

// localStorage.setItem("respuestas",JSON.stringify(respuestas));

// mostrarRespuestas();


//}



//function mostrarRespuestas() {
 //  let lista =
//    document.getElementById("lista");
//   let contador = 
//   document.getElementById("contador");
//   let mensajevacio =
//    document.getElementById("mensaje-vacio");
//    lista.innerHTML = "";

 //   lista.innerHTML = "";
 //   contador.innerText =
//    respuestas.length

//    if (respuestas.length === 0) {
//      mensajevacio.innerText = "AUN NO HAY RESPUESTAS. ";
//    }

//    else {
 //     mensajevacio.innerText = "";


//    for (let i = 0; i < respuestas.length; i++) {
//      lista.innerHTML += "<li>" + respuestas[i] + "</li>";
//      
//    }
//   } 
//}

//function borrar() {
//   if (confirm("SEGURO QUE QUIERES BORRAR TODO?")) {
//      respuestas = [];
   

 //   localStorage.removeItem("respuestas");
 //   mostrarRespuestas();
 //  }
//}

let respuestas =
JSON.parse(localStorage.getItem("respuestas")) || [];

mostrarRespuestas();

function enviar() {
   let r1 = 
 document.getElementById("pregunta1").value;
   let r2 =
 document.getElementById("pregunta2").value;

 if (r1 === "" || r2 === "") {
   alert("RESPONDE TODAS LAS PREGUNTAS");
   return;
 }

 let encuesta = {
   comida: r1 ,
   bebida: r2
 };

 respuestas.push(encuesta);

 localStorage.setItem("respuestas", JSON.stringify(respuestas));

 mostrarRespuestas();
}

function mostrarRespuestas() {
   let lista =
 document.getElementById("lista");
 lista.innerHTML = "";

 for (let i = 0; i < respuestas.length; i++) {
      let item = respuestas[i];

      lista.innerHTML += "<li>comida: " + item.comida + " | bebida: " + item.bebida + "</li>";
                         
 }



}

function borrar() {
   if (confirm("SEGURO QUE QUIERES BORRAR TODO?")) {
      respuestas = [];

      localStorage.removeItem("respuestas");
     mostrarRespuestas();
    }
}
    
  