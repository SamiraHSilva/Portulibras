//referente ao Firebase



var firebaseConfig = {
    apiKey: "AIzaSyD1yc1BXWfmuowXN3U1vRNiFQTi034XOvA",
    authDomain: "tccportulibras.firebaseapp.com",
    databaseURL: "https://tccportulibras.firebaseio.com",
    projectId: "tccportulibras",
    storageBucket: "tccportulibras.appspot.com",
    messagingSenderId: "285577171119",
    appId: "1:285577171119:web:7859dbc2465c7ee8c2845a"
  };
  
  firebase.initializeApp(firebaseConfig);

  var db= firebase.firestore();
  var email= document.getElementById('email');
  var senha= document.getElementById('senha');
  var login= document.getElementById('login');
  var message= document.getElementById('message');
  var sair= document.getElementById('logout');
  var nome= document.getElementById('nome');
  var nomecad= document.getElementById('nomecad');
  var senhacad= document.getElementById('senhacad');
  var emailcad= document.getElementById('emailcad');
  var lista= document.getElementById('lista');
  var iduser;

var bdalfa=0;
var bdfami=0;
var bdcomida=0;
var bdcor=0;
var bdsaud=0;
var bdanimal=0;
var bdfinal=0;
var bdbonus=0;
  
 cad.addEventListener('click',() =>{
   const usuario={
    nome: nomecad.value,
    email: emailcad.value,
    senha: senhacad.value,
    pontoalfa:0,
    pontocor:0,
    pontoanimal:0,
    pontofami:0,
    pontosaud:0,
    pontocomida:0,
	pontofinal:0,
	bonus:0
   };

firebase.auth().createUserWithEmailAndPassword(usuario.email, usuario.senha)
.then(data =>{
  const uid= data.user.uid;
 
  const users= firebase.firestore().collection('users');
  users.doc(uid).set({
    nome: usuario.nome,
    email: usuario.email,
    pontoalfa: usuario.pontoalfa,
    pontocor: usuario.pontocor,
    pontoanimal: usuario.pontoanimal,
    pontofami: usuario.pontofami,
    pontosaud: usuario.pontosaud,
    pontocomida: usuario.pontocomida,
	pontofinal: usuario.pontofinal,
	bonus: usuario.bonus
  });
 
  $('#telacad').removeClass('ativa');
  	$('#telalogin').addClass('ativa');

}).catch(error =>{
	Swal.fire({
		icon: 'error',
		title: 'Oops... Isto não funcionou! ',
		text: 'Este email já está em uso por outra conta.'
		
	  })
  });
});


//Login Firebase
login.addEventListener('click', function(){
const user=
  firebase.auth().signInWithEmailAndPassword(email.value, senha.value).then(function(result){
	const Toast = Swal.mixin({
		toast: true,
		position: 'top-end',
		showConfirmButton: false,
		timer: 3000,
		timerProgressBar: true,
		onOpen: (toast) => {
		  toast.addEventListener('mouseenter', Swal.stopTimer)
		  toast.addEventListener('mouseleave', Swal.resumeTimer)
		}
	  })	  
	  Toast.fire({
		icon: 'success',
		title: 'Conectado com sucesso!'
	  })
	  listausers();
    $('#telalogin').removeClass('ativa');
	$('#menu').addClass('ativa');
	var user = firebase.auth().currentUser;
if (user) {
  
  iduser=user.uid;

} else {
	console.log('usuario conectado');
}
  }
  )
  .catch(function (error){
    Swal.fire({
		icon: 'error',
		title: 'Oops... Isto não funcionou! ',
		text: 'Por favor, verifique seu email e senha.'
		
	  })
  });
});

//Logout Firebase
sair.addEventListener('click', function(){
  firebase.auth().signOut().then(function(){
	$('#menu').removeClass('ativa');
	$('#telalogin').addClass('ativa');
	$('#email').val(""); 
	$('#senha').val(""); 
	}, function(error){
    console.error(error);
  });
});


//Lista usuários por pontuação final decrescente
function listausers(){
	var i=1;
	lista.innerHTML='';
	var user = firebase.auth().currentUser;
	const users= firebase.firestore().collection('users').orderBy('pontofinal',"desc")
	users.get().then(snap =>{
		
		snap.forEach(doc =>{
		
			var br= document.createElement('br');
			var div= document.createElement('div');
			var palfa=document.getElementById('palfa');
			var panim=document.getElementById('panim');
			var pcor=document.getElementById('pcor');
			var psaud=document.getElementById('psaud');
			var pfami=document.getElementById('pfami');
			var pcomi=document.getElementById('pcomi');
			var pfinal=document.getElementById('pfinal');
			var importante= document.getElementById('importante');
			
			if (user.email== doc.data().email) {
				div.classList.add('voce');
				div.innerHTML = ''+i++ +'&#186'+' Você '+' : '+ doc.data().pontofinal+' pontos';
				  lista.appendChild(div);
				  lista.appendChild(br);
				  var soma= doc.data().pontoalfa+
					 doc.data().pontoanimal+
					 doc.data().pontocomida+
					 doc.data().pontocor+
					 doc.data().pontosaud+
					 doc.data().pontofami+
					 doc.data().bonus
					 
				  palfa.innerHTML='ALFABETO: '+doc.data().pontoalfa+' pontos';
				  pcor.innerHTML='CORES: '+doc.data().pontocor+' pontos';
				  panim.innerHTML='ANIMAIS: '+doc.data().pontoanimal+' pontos';
				  psaud.innerHTML='SAUDAÇÕES: '+doc.data().pontosaud+' pontos';
				  pcomi.innerHTML='COMIDAS E BEBIDAS: '+doc.data().pontocomida+' pontos';
				  pfami.innerHTML='FAMÍLIA: '+doc.data().pontofami+' pontos';
				  importante.innerHTML= 'Olá, '+doc.data().nome+'! O que você quer aprender hoje?';
				  bdalfa=doc.data().pontoalfa;
				  bdanimal=doc.data().pontoanimal;
				  bdcomida=doc.data().pontocomida;
				  bdsaud=doc.data().pontosaud;
				  bdfami=doc.data().pontofami;
				  bdcor=doc.data().pontocor;
				  bdfinal=doc.data().pontofinal;
				  bdbonus=doc.data().bonus;
				  
				
				  if(bdfinal >5 && bdfinal <10)
				  {
					$('#desafio').removeClass('oculto');
					$('#desafio').addClass('visivel');
				  }
				  else{
					$('#desafio').removeClass('visivel');
					$('#desafio').addClass('oculto');
				  }
				 
				

		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontofinal:soma					
			}
			)
		}
		
		pfinal.innerHTML='TOTAL: '+doc.data().pontofinal+' pontos';

				} else {
				div.classList.add('outros');	
				div.innerHTML = ' '+i++ +'&#186'+' '+doc.data().nome+' : '+ doc.data().pontofinal+' pontos';
				  lista.appendChild(div);
				  lista.appendChild(br);
				}
		})	
	})
}

/////////////////////////////////////////////////////////////////////////////////////////////////////////

//referente a tela Loading
function mostraLoad() {
	$('#loading').removeClass('ativa');
	$('#telalogin').addClass('ativa');	
	
}

//referente às trocas de telas
function trocatela(){
    $('.clicado').click(function(){
        var proxTela= $(this).attr('proxTela');
        $('.pg').removeClass('ativa');
		$(proxTela).addClass('ativa');
	
    });
}
trocatela();

var acertosalfa= 0;
var acertosfami= 0;
var acertoscomida= 0;
var acertoscores= 0;
var acertossaud= 0;
var acertosanimal= 0;
var acertosfinal=0;
var acertos=0;
//Referente aos áudios
var correto = document.getElementById("corretoaudio");
var errado =document.getElementById("erradoaudio");
var otimo= document.getElementById("palmasaudio");
var quepena= document.getElementById("quepenaaudio");
var h3= document.getElementById('h3');
var h31= document.getElementById('h31');
var travacor= document.getElementById('travacor');
var travafami= document.getElementById('travafami');
var travacomida= document.getElementById('travacomida');
var travasaud= document.getElementById('travasaud');
var travaanimais= document.getElementById('travaanimais');

function exato() {
correto.play();
}

function incorreto() {
	errado.play();
}


function legal() {
	otimo.play();
	}


function tudoerrado() {
	quepena.play();
	}


function verificaletG(name){
        
	if (name== "g" )
	{	
	Swal.fire({
		icon: 'success',
		title: 'Correto!',
		})
	$('#atA').addClass('ativa');
	$('#atG').removeClass('ativa');
		acertosalfa = acertosalfa+1;
		listausers();	
	
	}
else{
	
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#atA').addClass('ativa');
	$('#atG').removeClass('ativa');
	listausers();
}
listausers();
}

function verificaletA(name){
    
	if (name== "a" )
	{
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#atL').addClass('ativa');
		$('#atA').removeClass('ativa');
		acertosalfa = acertosalfa+1;
		listausers();

	}
else{

		Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#atL').addClass('ativa');
	$('#atA').removeClass('ativa');
	listausers();

}
listausers();
}

function verificaletL(name){
           
	if (name== "l" )
	{
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertosalfa = acertosalfa+1;
			if(acertosalfa<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}	
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção CORES desbloqueada';
			$('#cores').removeClass('bloqueado');
			travacor.style.display='none';			
			legal();
			}
		
		$('#atL').removeClass('ativa');
		
	
	
		var user = firebase.auth().currentUser;
if (user) {
  iduser=user.uid;

  db.collection('users').doc(iduser).update({
	  pontoalfa: acertosalfa
	})
}
listausers();
	acertosalfa=0;	
	}
else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertosalfa<2){
			$('#ops').addClass('ativa');
			tudoerrado();
	
		}
		else{
		$('#parabens').addClass('ativa');
		h3.innerHTML='Seção CORES desbloqueada';
		$('#cores').removeClass('bloqueado');
		travacor.style.display='none';
			legal();
		}
	
	$('#atL').removeClass('ativa');
	
	var user = firebase.auth().currentUser;
	if (user) {
	  iduser=user.uid;
	  db.collection('users').doc(iduser).update({
		  pontoalfa: acertosalfa
		})
	}
	listausers();
	acertosalfa=0;
}
listausers();
}


function familia1(name){
    
	if (name== "mãe" )
	{
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#fami2').addClass('ativa');
		$('#fami1').removeClass('ativa');
		acertosfami = acertosfami+1;
		listausers();

	}
else{

		Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#fami2').addClass('ativa');
	$('#fami1').removeClass('ativa');
	listausers();
}
listausers();
}

function familia2(name){
    
	if (name== "irmã" )
	{
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#fami3').addClass('ativa');
		$('#fami2').removeClass('ativa');
		acertosfami = acertosfami+1;
		listausers();

	}
else{
	
		Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#fami3').addClass('ativa');
	$('#fami2').removeClass('ativa');
	listausers();
}
listausers();
}

function familia3(name){
    
	if (name== "pai" )
	{
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertosfami = acertosfami+1;
			if(acertosfami<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção ANIMAIS desbloqueada';
			$('#animais').removeClass('bloqueado');
			travaanimais.style.display='none';	
			legal();
			}
	
		$('#fami3').removeClass('ativa');
		
		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontofami: acertosfami
			})
		}
		acertosfami=0;
		listausers();
	}
else{

		Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertosfami<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção ANIMAIS desbloqueada';
			$('#animais').removeClass('bloqueado');
			travaanimais.style.display='none';	
			legal();
			}
	$('#fami3').removeClass('ativa');
	acertosfami = acertosfami+1;
		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontofami: acertosfami
			})
		}
		acertosfami=0;
		listausers();
	
}
listausers();
}

function azul(name){
	if(name=='azul'){
		 
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#sequencia').addClass('ativa');
		$('#azul').removeClass('ativa');
		acertoscores= acertoscores+1;
		listausers();
	
	}
	else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#sequencia').addClass('ativa');
	$('#azul').removeClass('ativa');
	listausers();
	}
	listausers();
}

function sequencia(value){
	if(value== 'correto'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#sequencia2').addClass('ativa');
		$('#sequencia').removeClass('ativa');
		acertoscores= acertoscores+1;
		listausers();
	}
	else{
	
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#sequencia2').addClass('ativa');
	$('#sequencia').removeClass('ativa');
	listausers();
	}
	listausers();
}

function sequencia2(value){
	if(value== 'correto'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertoscores= acertoscores+1;
			if(acertoscores<2){
				$('#ops').addClass('ativa');
				tudoerrado();
				}
				else{
				$('#parabens').addClass('ativa');
				h3.innerHTML='Seção FAMÍLIA desbloqueada';
				$('#familia').removeClass('bloqueado');
				travafami.style.display='none';	
				legal();
				}
		$('#sequencia2').removeClass('ativa');
		

		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontocor: acertoscores
			})
		}
		acertoscores=0;
		listausers();
	}
	else{
		
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertoscores<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção FAMÍLIA desbloqueada';
			$('#familia').removeClass('bloqueado');
			travafami.style.display='none';	
			legal();
			}
	$('#sequencia2').removeClass('ativa');

		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontocor: acertoscores
			})
		}
		acertoscores=0;
		listausers();
	}
	listausers();
}

function comida1(value){
	if(value== 'bolo'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#com2').addClass('ativa');
		$('#com1').removeClass('ativa');
		acertoscomida= acertoscomida+1;
		listausers();
	}
	else{
		
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#com2').addClass('ativa');
	$('#com1').removeClass('ativa');
	listausers();
	}
	listausers();
}

function comida2(value){
	if(value== 'lasanha'){
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#com3').addClass('ativa');
		$('#com2').removeClass('ativa');
		acertoscomida= acertoscomida+1;
		listausers();
	}
	else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#com3').addClass('ativa');
	$('#com2').removeClass('ativa');
	listausers();
	}
	listausers();
}

function comida3(value){
	if(value== 'água'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertoscomida= acertoscomida+1;
			if(acertoscomida<2){
				$('#ops').addClass('ativa');
				tudoerrado();
				}
				else{
				$('#parabens').addClass('ativa');
				h3.innerHTML='Seção SAUDAÇÕES desbloqueada';
				$('#saudacoes').removeClass('bloqueado');
				travasaud.style.display='none';	
				legal();
				}
		$('#com3').removeClass('ativa');
		

		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontocomida: acertoscomida
			})
		}
		listausers();
		acertoscomida=0;
	}
	else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertoscomida<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção SAUDAÇÕES desbloqueada';
			$('#saudacoes').removeClass('bloqueado');
			travasaud.style.display='none';	
			legal();
			}
	$('#com3').removeClass('ativa');
	var user = firebase.auth().currentUser;
	if (user) {
	  iduser=user.uid;
	  db.collection('users').doc(iduser).update({
		  pontocomida: acertoscomida
		})
	}
	acertoscomida=0;
	listausers();
}
listausers();
}

function s1(value){
	if(value== 'correto'){
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#saud2').addClass('ativa');
		$('#saud1').removeClass('ativa');
		acertossaud= acertossaud+1;
		listausers();
	}
	else{
		
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#saud2').addClass('ativa');
	$('#saud1').removeClass('ativa');
	listausers();
	}
	listausers();
}
function s2(value){
	if(value== 'correto'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#saud3').addClass('ativa');
		$('#saud2').removeClass('ativa');
		acertossaud= acertossaud+1;
		listausers();
	}
	else{
	
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#saud3').addClass('ativa');
	$('#saud2').removeClass('ativa');
	listausers();
	}
	listausers();
}
function s3(value){
	if(value== 'correto'){
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertossaud= acertossaud+1;
			if(acertossaud<2){
				$('#ops').addClass('ativa');
				tudoerrado();
				}
				else{
				$('#parabens').addClass('ativa');
				h3.innerHTML='Completo';
				legal();
				}
		$('#saud3').removeClass('ativa');
		
		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontosaud: acertossaud
			})
		}
		acertossaud=0;
		listausers();
	}
	else{
		
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertossaud<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Completo';
			legal();
			}
	$('#saud3').removeClass('ativa');

		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontosaud: acertossaud
			})
		}
		acertossaud=0;
		listausers();
	}
	listausers();
}

function a1(value){
	if(value== 'gato'){
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#anim2').addClass('ativa');
		$('#anim1').removeClass('ativa');
		acertosanimal= acertosanimal+1;
		listausers();
	}
	else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#anim2').addClass('ativa');
	$('#anim1').removeClass('ativa');
	listausers();
	}
	listausers();
}

function a2(value){
	if(value== 'aranha'){
	
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
		$('#anim3').addClass('ativa');
		$('#anim2').removeClass('ativa');
		acertosanimal= acertosanimal+1;
		listausers();
	}
	else{

	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
	$('#anim3').addClass('ativa');
	$('#anim2').removeClass('ativa');
	listausers();
	}
	listausers();
}

function a3(value){
	if(value== 'cachorro'){
		
		Swal.fire({
			icon: 'success',
			title: 'Correto!',
			})
			acertosanimal= acertosanimal+1;
			if(acertosanimal<2){
				$('#ops').addClass('ativa');
				tudoerrado();
				}
				else{
				$('#parabens').addClass('ativa');
				h3.innerHTML='Seção COMIDA desbloqueada';
				$('#comida').removeClass('bloqueado');
				travacomida.style.display='none';	
				legal();
				}
		$('#anim3').removeClass('ativa');
		
		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontoanimal: acertosanimal
			})
		}
		acertosanimal=0;
		listausers();
	}
	else{
	
	Swal.fire({
		icon: 'error',
		title: 'Errado!',
		})
		if(acertosanimal<2){
			$('#ops').addClass('ativa');
			tudoerrado();
			}
			else{
			$('#parabens').addClass('ativa');
			h3.innerHTML='Seção COMIDA desbloqueada';
			$('#comida').removeClass('bloqueado');
			travacomida.style.display='none';	
			legal();
			}
	$('#anim3').removeClass('ativa');

		var user = firebase.auth().currentUser;
		if (user) {
		  iduser=user.uid;
		  db.collection('users').doc(iduser).update({
			  pontoanimal: acertosanimal
			})
		}
		acertosanimal=0;
		listausers();
	}
	
	listausers();
}
///referente ao jogo da memória
(function(){

	var imagens=[];

	var viradas=[];

	var imgcerto= document.querySelector("#imgcartasiguais");

	for (var i=0; i<12; i++){
		var img= {
			src: 'img/'+i+'.png',
			id: i%6

		};
		imagens.push(img)
	}

	iniciajogo();

	function iniciajogo(){
		viradas=[];
		imagens = sorteia(imagens);
		var facefrente= document.getElementsByClassName('frente');
		for (var i=0; i<12; i++){
			var carta= document.querySelector('#c'+i);
			carta.addEventListener('click', gira,false);
			facefrente[i].style.background= "url('"+imagens[i].src+"')";
			facefrente[i].setAttribute('id', imagens[i].id);
		}
	}
	function sorteia(antigovet){
		var novovet= [];
		while(novovet.length !== antigovet.length){
			var i= Math.floor(Math.random()*antigovet.length);

			if(novovet.indexOf(antigovet[i])<0){
				novovet.push(antigovet[i]);

			}

		}
		return novovet;
	}

	function gira(){
		if(viradas.length <2){
			var faces= this.getElementsByClassName('face');

			if(faces[0].classList.length >2){
				return;
			}

			faces[0].classList.toggle('giracarta');
			faces[1].classList.toggle('giracarta');

			viradas.push(this);

			if(viradas.length===2){
				if(viradas[0].childNodes[3].id === viradas[1].childNodes[3].id){
					viradas[0].childNodes[1].classList.toggle('igual');
					viradas[0].childNodes[3].classList.toggle('igual');
					viradas[1].childNodes[1].classList.toggle('igual');
					viradas[1].childNodes[3].classList.toggle('igual');

					cartasiguais();
					acertos++;
					viradas=[];
					if(acertos===6){
						$('#jogo').removeClass('ativa');
						$('#completo').addClass('ativa');
						h31.innerHTML='Você ganhou mais 10 pontos!';
						legal();
						var user = firebase.auth().currentUser;
						if (user) {
						  iduser=user.uid;
						
						  db.collection('users').doc(iduser).update({
							  bonus: 10
							})
						}
						listausers();
					}
				}
			}
		}
		else{
			viradas[0].childNodes[1].classList.toggle('giracarta');
			viradas[0].childNodes[3].classList.toggle('giracarta');
			viradas[1].childNodes[1].classList.toggle('giracarta');
			viradas[1].childNodes[3].classList.toggle('giracarta');

			viradas=[];

		}


	}
	function cartasiguais(){
		imgcerto.style.zIndex= 1;
		imgcerto.style.top= 150 +'px';
		imgcerto.style.opacity=0;
		setTimeout(function(){
			imgcerto.style.zIndex= -1;
			imgcerto.style.top= 250 +'px';
			imgcerto.style.opacity=1;
				
		}, 1500);

	}
}());
