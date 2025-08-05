import './App.css';
import './styles/style_craneo.css'
import React, { useState} from 'react';
import imagenCraneo from './imgs/craneo.JPG'

function App() {

  const [inicioCraneo, setInicioCraneo] = useState(false);
  const [imagenFondo, setImagenFondo] = useState('none');
  const [pregunta, setPregunta] = useState(null);
  const [aciertos, setAciertos] = useState([]);
  const [boton1Deshabilitado, setBoton1Deshabilitado] = useState(false);
  const [boton2Deshabilitado, setBoton2Deshabilitado] = useState(false);
  const [boton3Deshabilitado, setBoton3Deshabilitado] = useState(false);
  const [boton4Deshabilitado, setBoton4Deshabilitado] = useState(false);
  const [boton5Deshabilitado, setBoton5Deshabilitado] = useState(false);
  const [boton6Deshabilitado, setBoton6Deshabilitado] = useState(false);
  const [boton7Deshabilitado, setBoton7Deshabilitado] = useState(false);
  const [boton8Deshabilitado, setBoton8Deshabilitado] = useState(false);
  const [boton9Deshabilitado, setBoton9Deshabilitado] = useState(false);
  const [boton10Deshabilitado, setBoton10Deshabilitado] = useState(false);
  const [boton11Deshabilitado, setBoton11Deshabilitado] = useState(false);
  const [feedback, setFeedback] = useState('');
  const huesos_craneo = ["frontal", "parietal", "nasal", "lacrimal", "etmoides", "esfenoides", "occipital",
          "temporal", "cigomatico", "maxilar", "mandibula"
      ];

  function resetear_botones(){
    setBoton1Deshabilitado(false);
    setBoton2Deshabilitado(false);
    setBoton3Deshabilitado(false);
    setBoton4Deshabilitado(false);
    setBoton5Deshabilitado(false);
    setBoton6Deshabilitado(false);
    setBoton7Deshabilitado(false);
    setBoton8Deshabilitado(false);
    setBoton9Deshabilitado(false);
    setBoton10Deshabilitado(false);
    setBoton11Deshabilitado(false);
  }

  function obtenerPregunta(listado){
    if(inicioCraneo){
      let disponibles = listado.filter(h => !aciertos.includes(h));
        if (disponibles.length === 0) {
            return null;
        }
        const prg = disponibles[Math.floor(Math.random() * disponibles.length)];
        return prg;
    }
  }

  function boton1Pulsado(){
    const valor = "frontal";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton1Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        setAciertos([]);
        resetear_botones();
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton2Pulsado(){
    const valor = "parietal";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton2Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton3Pulsado(){
    const valor = "nasal";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton3Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton4Pulsado(){
    const valor = "lacrimal";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton4Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton5Pulsado(){
    const valor = "etmoides";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton5Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton6Pulsado(){
    const valor = "esfenoides";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton6Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton7Pulsado(){
    const valor = "occipital";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton7Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton8Pulsado(){
    const valor = "temporal";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton8Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton9Pulsado(){
    const valor = "cigomatico";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton9Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton10Pulsado(){
    const valor = "maxilar";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton10Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        resetear_botones();
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function boton11Pulsado(){
    const valor = "mandibula";
    if(pregunta === valor){
      setFeedback("¡Acierto!");
      setBoton11Deshabilitado(true);
      const nuevosAciertos = [...aciertos, pregunta];
      setAciertos(nuevosAciertos);
      setTimeout(()=>{
        if(huesos_craneo.length === nuevosAciertos.length){
        alert("¡Enhorabuena! Conseguiste acertar todo");
        setAciertos([]);
      }else{
        const preguntasPendientes = huesos_craneo.filter(hueso => !nuevosAciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }
      }, 500);
    }else{
      setFeedback("Error");
      setTimeout(()=>{
        const preguntasPendientes = huesos_craneo.filter(hueso => !aciertos.includes(hueso));
        setPregunta(obtenerPregunta(preguntasPendientes));
      }, 500);
    }
  }

  function craneoPulsado(){
    setInicioCraneo(true);
    setPregunta(obtenerPregunta(huesos_craneo));
    setImagenFondo(`url(${imagenCraneo})`);
  }


  return (<div>
    <div id="contenedor_boton_craneo">
      <button onClick={craneoPulsado}>Craneo</button>
    </div>
    {inicioCraneo &&(
      <div id="cuestion">
        <section id="seccion_pregunta">
          <p style={{textAlign:'center'}}>{pregunta}</p>
          <p style={{textAlign:'center'}}>{feedback}</p>
        </section>
        <section id="seccion_botones" style={{'--fondo-dinamico':imagenFondo}}>
          <button onClick={boton1Pulsado} className='formato_boton1' disabled={boton1Deshabilitado}>1</button>
          <button onClick={boton2Pulsado} className='formato_boton2' disabled={boton2Deshabilitado}>2</button>
          <button onClick={boton3Pulsado} className='formato_boton3' disabled={boton3Deshabilitado}>3</button>
          <button onClick={boton4Pulsado} className='formato_boton4' disabled={boton4Deshabilitado}>4</button>
          <button onClick={boton5Pulsado} className='formato_boton5' disabled={boton5Deshabilitado}>5</button>
          <button onClick={boton6Pulsado} className='formato_boton6' disabled={boton6Deshabilitado}>6</button>
          <button onClick={boton7Pulsado} className='formato_boton7' disabled={boton7Deshabilitado}>7</button>
          <button onClick={boton8Pulsado} className='formato_boton8' disabled={boton8Deshabilitado}>8</button>
          <button onClick={boton9Pulsado} className='formato_boton9' disabled={boton9Deshabilitado}>9</button>
          <button onClick={boton10Pulsado} className='formato_boton10' disabled={boton10Deshabilitado}>10</button>
          <button onClick={boton11Pulsado} className='formato_boton11' disabled={boton11Deshabilitado}>11</button>
        </section>
      </div>
    )}
  </div>
  );
}

export default App;
