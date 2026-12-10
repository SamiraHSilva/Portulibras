

function trocatela(){
    $('.clicado').click(function(){
        var proxTela= $(this).attr('proxTela');
        $('.pg').removeClass('ativa');
        $(proxTela).addClass('ativa');
    });
}
trocatela();


var alfa=['a','b','c','d','e','f','g','i','l','m'];//,'1','2','3','4','5','6','7','8','9','10'//23

let imagens = [
{src: "img/a.png", name:"a", id:0},
{src: "img/b.png", name:"b", id:1},
{src: "img/c.png", name:"c", id:2},
{src: "img/d.jpg", name:"d", id:3},
{src: "img/e.png", name:"e", id:4},
{src: "img/f.jpg", name:"f", id:5},
{src: "img/g.png", name:"g", id:6},
{src: "img/i.png", name:"i", id:7},
{src: "img/l.png", name:"l", id:8},
{src: "img/m.png", name:"m", id:9}
];
//referente a tela "Qual é a letra?"
function imageRandom(){
var id;
id=Math.floor(Math.random() * imagens.length);
return id;
}

var id=imageRandom();

function imagePath(){
var path;
path= imagens[id].src.toString();
return path;
}

//console.log("path", id);
var src= document.getElementsByClassName("random").setAttribute("src", imagePath());
//var b = document.getElementsByClassName("random"); 
//b.setAttribute("src", imagePath());

var nome=document.getElementsByClassName("random");
nome.setAttribute("name", imagens[id].name);	

function verificar(){

var img= document.getElementsByClassName("random");
			var nomeimg= img.getAttribute("name");
			var input=document.getElementById('letra').value;
			var erros=0;
			var acertos=0;

			if (nomeimg == input){
				alert("Parabéns!!! Você acertou!!!");
				input= document.getElementById('letra').value=" ";
			
		   }
			else{
				alert("Ops! Tente de novo!");
				input= document.getElementById('letra').value=" ";
				erros=erros+1;
				console.log("erros", erros);
			}
		
    }
    //referente a tela "Qual das quatro"
   
          
			//Função que verifica clique em A  
			function adicionaGif(){
				var gif= document.getElementById("lele");
				gif.setAttribute("src", "errado.gif");			
			}
			function imgCorreto(){
				var gif= document.getElementById("lele");
				gif.setAttribute("src", "muitobem.gif");			
			}
				function verificaClickA(name){
       
				if (name== "a" )
					{
						imgCorreto();
          
						var divB= document.getElementById("letraB");
						divB.style.display='block';
           
						var divA= document.getElementById("letraA");
						divA.style.display='none';
                     
					}
				else{
						//alert("Você errou! Tente novamente");
						adicionaGif();
						

					}
					
				}
			//Função que verifica clique em B
				function verificaClickB(name){
           
					if (name== "b" )
					{
						imgCorreto();
                
						var divC= document.getElementById("letraC");
						divC.style.display='block';

						var divB= document.getElementById("letraB");
						divB.style.display='none';
					}
				else{
						adicionaGif();
					}
				}
		
			//Função que verifica clique em C
				function verificaClickC(name){
					if (name== "c" )
					{
						imgCorreto();
          
						var divD= document.getElementById("letraD");
						divD.style.display='block';
           
						var divC= document.getElementById("letraC");
						divC.style.display='none';
                     
					}
					else{
						adicionaGif();
					}
				}
				//Função que verifica clique em D
				function verificaClickD(name){
					if (name== "d" )
					{
						imgCorreto();
						var divE= document.getElementById("letraE");
						divE.style.display='block';
           
						var divD= document.getElementById("letraD");
						divD.style.display='none';
                
					}
					else{
					adicionaGif()
					}
				}
			


/*var app = {
    // Application Constructor
    initialize: function() {
        document.addEventListener('deviceready', this.onDeviceReady.bind(this), false);
    }

    // deviceready Event Handler
    //
    // Bind any cordova events here. Common events are:
    // 'pause', 'resume', etc.
    onDeviceReady: function() {
        this.receivedEvent('deviceready');
        document.addEventListener("deviceready", onDeviceReady, false);
function onDeviceReady() {
$("#content").html("Hello, World! Demo JQuery Mobile com PhoneGap 2!");
}
    },

    // Update DOM on a Received Event
    receivedEvent: function(id) {
        var parentElement = document.getElementById(id);
        var listeningElement = parentElement.querySelector('.listening');
        var receivedElement = parentElement.querySelector('.received');

        listeningElement.setAttribute('style', 'display:none;');
        receivedElement.setAttribute('style', 'display:block;');

        console.log('Received Event: ' + id);
    }
};

app.initialize();*/