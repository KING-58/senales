import { Component, computed, effect, signal, linkedSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { __values } from 'tslib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('senales');

  nombre ="EBER"
 
  nombre2 =signal ("EBER")

  precio = signal(125)
  cantidad = signal (25)

  //total = this.precio() * this.cantidad();
  
  total2 = computed(() => this.cantidad() * this.precio());

   signalSet = signal(0);


  incrementar (){
     this.cantidad.update((val) => val + 1);
    this.signalSet.set(12586)
    this.signalSet.set(-1)
  }

  decrementar (){
    this.cantidad.update((val)=>{
     if(val===0){
      alert("EL NUMERO YA LLEGO A 0")
      console.log(__values)
     }else {
      return val-1
     }
     return 0
    }
    )
  }

//EFFECT -> EFECTO QUE SE GENERO AL MOMENTO DE 

count = signal (0)
signalEffect = effect(()=>{
  console.log('EL COUNT INCREMENTO , SU NUEVO VALOR')
})

incrementarEffect(){
  this.count.update((val)=>val+1)
}
decrementEffect (){
  this.count.update((val)=>val-1)
}

//LINKED SIGNAL

limite = signal(5)
valorBuscado=signal('')
 paginaActual = signal(1);

resultadoPagina = linkedSignal({
  source : this.valorBuscado,
  computation:() => {
    return 0
  }
});

paginaSiguiente(){
  this.resultadoPagina.update(page=>+1)
}
paginaAnterior(){
    this.resultadoPagina.update(page=>page-1)
  }

//TIPOS QUE PUEDEN ALMACENAR LAS SEÑALES

signalBoolean = signal (true)
arraySignal = signal(["Hola","Como","estas"])
array25Signal = signal (["Hola","Como",25])
nullSignal = signal (null)
undefinedSignal = signal (undefined)
objectSignal = signal<Persona>({
  nombre: "Pedro",
  edad: 2,
  apellido: "jhdjshad"
});
sinna1 = signal("Hola mundo")
texto = "Hola mundo"

verSignal(){
  return console.log(this.objectSignal().edad)
}
//CREANDO UNA SEÑAL LLMADA CONTADOR
//ASIGNANDOLE UN VALOR INICAL 5
contador= signal (5)
//CUANDO UTILIZO  AL SET REEPLAZO EL VALOR
//INICIAL CON UN NUEVO
actualizarContador (){
  this.contador.set (25)
  //IMPRIMIENDO VALOR CON EL CONTADOR
  console.log( this.contador())
}
//UPDATE ME PERMITE CAMBIAR EL VALOR POR UN NUEVO
//SIN NESESIDAD DE OLVIDARSE DEL ANTERIOR
actualizarUpdate(){
  this.contador.update((val)=>val+1)
  console.log(this.contador());
}

firtName = signal("LUIS")
lastName = signal ("FERNANFEZ")

fullName = computed(() => `${this.firtName()} ${this.lastName()}`);


imprimirFullName (){
  console.log(this.fullName());
  this.firtName.set('JUAN')
  console.log(this.fullName)
}

private_count = signal(0);
count2 = this.private_count.asReadonly();

//CONSTANTE

leer() {
  console.log(this.count2());
}

actualizar(val: number) {
  this.private_count.set(val);
}




}
interface Persona {
  nombre:string,
  edad:number,
  apellido:string,
  correo?:string
};

