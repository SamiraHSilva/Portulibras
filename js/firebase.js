//const { firestore } = require("firebase");
/*
var firebaseConfig = {
    apiKey: "AIzaSyD1yc1BXWfmuowXN3U1vRNiFQTi034XOvA",
    authDomain: "tccportulibras.firebaseapp.com",
    databaseURL: "https://tccportulibras.firebaseio.com",
    projectId: "tccportulibras",
    storageBucket: "tccportulibras.appspot.com",
    messagingSenderId: "285577171119",
    appId: "1:285577171119:web:7859dbc2465c7ee8c2845a"
  };
  
  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
///////////////////////////////////////////////////////////////////////////////////////////////
  var db= firebase.firestore();
  var email= document.getElementById('email');
  var senha= document.getElementById('senha');
  var login= document.getElementById('login');
  var message= document.getElementById('message');
  var sair= document.getElementById('sair');
  //var cad= document.getElementById('cad');
  var nome= document.getElementById('nome');
  //var emailcad= document.getElementById('emailcad');
  //var senhacad= document.getElementById('senhacad');
  //var cadastro= document.getElementById('cadastro');
  var lista= document.getElementById('lista');
  var anom= document.getElementById('anom');

 cad.addEventListener('click',() =>{
   const usuario={
    nome: nome.value,
    email: email.value,
    senha: senha.value,
    pontoalfa:0,
    pontocor:0,
    pontoanimal:0,
    pontofami:0,
    pontosaud:0,
    pontocomida:0,
    pontofinal:0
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
    pontofinal: usuario.pontofinal 
  });
  alert('Sucesso!');
}).catch(error =>{
  console.log(error.message);
  });
});

//Função atualiza pontuação
function editapontuacao(){
db.collection('users').doc(uid).set({
  pontoalfa:acertos
})
}


//Login Firebase
login.addEventListener('click', function(){
  firebase.auth().signInWithEmailAndPassword(email.value, senha.value).then(function(result){
    console.log(result);
    message.innerText = 'Bem vindo, ' + email.value;
    alert('Autenticado '+ email.value);  
    $('#telalogin').removeClass('ativa');
    $('#menu').addClass('ativa');
    
  })
  .catch(function (error){
    console.error(error.code);
    console.error(error.message);
    alert('Algo deu errado! Por favor, tente novamente!');
  });
});
//Logout Firebase
sair.addEventListener('click', function(){
  firebase.auth().signOut().then(function(){
    message.innerText = 'Você não fez logon ainda!';
    alert('Usuário saiu');
  }, function(error){
    console.error(error);
  });
});
//Logar sem conta Firebase
anom.addEventListener('click', function(){
  firebase.auth().signInAnonymously().then(function (result){
    console.log(result);
    message.innerText = 'Bem vindo, desconhecido';
    alert('Logado sem conta');
    $('#telalogin').removeClass('ativa');
    $('#menu').addClass('ativa');
  })
  .catch(function(error){
    console.error(error.code);
    console.error(error.message);
    alert('Algo deu errado! Por favor, tente novamente!');
  });
});

///lista usuários
/*
firebase.database().ref('usuarios').on('value', function(snapshot){
  snapshot.forEach(function(item){
    var li= document.createElement('li');
    li.appendChild(document.createTextNode(item.val().nome+ ' : ' + item.val().pontofinal));
    lista.appendChild(li);
  });
});
*/
//Cadastrar Firebase
/*cad.addEventListener('click', function(){
  firebase.auth().createUserWithEmailAndPassword(email.value, senha.value).then(function(){
    alert('Bem vindo'+ email.value);
    $('#telalogin').removeClass('ativa');
    $('#menu').addClass('ativa');
  })
.catch(function(error){
  console.error(error.code);
  console.error(error.message);
  alert("Falha ao cadastrar, verifique o erro no console.");
});
});*/