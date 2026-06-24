(function () {
  "use strict";

  const STORAGE_KEY = "milo-arcoiris-emociones:v1";
  const SCENE_COUNT = 6;

  const scenes = [
    {
      id: "cuerpo",
      title: "Milo escucha su cuerpo",
      shortTitle: "Escena 1 de 6",
      setting: "bedroom",
      expression: "curious",
      pose: "belly",
      alt: "Milo está en su habitación mirando señales suaves alrededor de su cuerpo.",
      segments: [
        {
          text: "Milo despierta con colores moviéndose dentro de su barriga.",
          duration: 4300,
          sound: "sparkle"
        },
        {
          text: "Nota su corazón, sus manos y su respiración. Su cuerpo le está contando algo.",
          duration: 5200,
          sound: "heart"
        },
        {
          text: "Antes de actuar, Milo se detiene y mira con calma qué siente.",
          duration: 4600,
          sound: "soft"
        }
      ],
      question: "Cuando Milo no sabe qué emoción siente, ¿qué puede observar primero?",
      choices: [
        {
          emoji: "🧍",
          label: "Las señales de su cuerpo",
          best: true,
          feedback: "Muy bien. El cuerpo puede dar pistas: barriga apretada, manos tensas, calor, frío o corazón rápido."
        },
        {
          emoji: "🙈",
          label: "Esconder lo que siente",
          best: false,
          feedback: "Gracias por elegir. También puede mirar su cuerpo y pedir apoyo; esconderlo no siempre ayuda a sentirse mejor."
        },
        {
          emoji: "🏃",
          label: "Salir corriendo",
          best: false,
          feedback: "A veces queremos escapar. Milo puede hacer una pausa primero para saber qué necesita."
        }
      ]
    },
    {
      id: "ruido",
      title: "El pasillo ruidoso",
      shortTitle: "Escena 2 de 6",
      setting: "hallway",
      expression: "worried",
      pose: "ears",
      alt: "Milo camina por un pasillo escolar con sonidos suaves dibujados como ondas.",
      segments: [
        {
          text: "En la escuela, el pasillo está lleno de pasos, voces y campanas.",
          duration: 4700,
          sound: "tap"
        },
        {
          text: "Milo siente el corazón rápido y sus orejas quieren descansar del ruido.",
          duration: 5000,
          sound: "heart"
        },
        {
          text: "Milo puede comunicar una necesidad sin gritar ni lastimar.",
          duration: 4500,
          sound: "soft"
        }
      ],
      question: "¿Qué puede decir o señalar Milo cuando el ruido le incomoda?",
      choices: [
        {
          emoji: "🤚",
          label: "Necesito un lugar tranquilo",
          best: true,
          feedback: "Excelente. Comunicar una necesidad ayuda a recibir apoyo y a cuidar el cuerpo."
        },
        {
          emoji: "📣",
          label: "Gritar más fuerte",
          best: false,
          feedback: "Puede pasar que el cuerpo quiera gritar. Una opción más segura es pedir una pausa o usar una tarjeta."
        },
        {
          emoji: "🤐",
          label: "No decir nada",
          best: false,
          feedback: "A veces cuesta hablar. Milo también puede señalar, escribir, hacer un gesto o pedir ayuda a una persona adulta."
        }
      ]
    },
    {
      id: "frustracion",
      title: "La torre que se cae",
      shortTitle: "Escena 3 de 6",
      setting: "classroom",
      expression: "frustrated",
      pose: "clenched",
      alt: "Milo está en el aula junto a una torre de bloques que acaba de caerse.",
      segments: [
        {
          text: "En el aula, Milo construye una torre alta con bloques de colores.",
          duration: 4300,
          sound: "block"
        },
        {
          text: "La torre se cae. Milo aprieta sus manos y siente calor en la cara.",
          duration: 5200,
          sound: "fall"
        },
        {
          text: "Esa sensación puede llamarse frustración. No es mala; solo trae un mensaje.",
          duration: 5400,
          sound: "soft"
        }
      ],
      question: "¿Qué emoción podría estar sintiendo Milo cuando la torre se cae?",
      choices: [
        {
          emoji: "😠",
          label: "Frustración o enojo",
          best: true,
          feedback: "Sí. Las manos apretadas, el calor y las ganas de empujar pueden ser señales de frustración."
        },
        {
          emoji: "😄",
          label: "Alegría tranquila",
          best: false,
          feedback: "La alegría también es válida. En esta escena, las señales del cuerpo se parecen más a frustración."
        },
        {
          emoji: "😴",
          label: "Mucho sueno",
          best: false,
          feedback: "El cansancio puede aparecer, pero aquí Milo muestra tensión y calor. Eso nos da otra pista."
        }
      ]
    },
    {
      id: "respiracion",
      title: "Respirar para volver a la calma",
      shortTitle: "Escena 4 de 6",
      setting: "calm",
      expression: "calm",
      pose: "breathing",
      alt: "Milo está en un rincón tranquilo con una flor, una vela dibujada y aros de respiración.",
      segments: [
        {
          text: "Milo quiere intentarlo otra vez, pero primero ayuda a su cuerpo.",
          duration: 4600,
          sound: "soft"
        },
        {
          text: "Huele una flor imaginaria contando despacio: uno, dos, tres.",
          duration: 5200,
          sound: "inhale"
        },
        {
          text: "Luego sopla una vela imaginaria. Su cuerpo empieza a bajar el volumen.",
          duration: 5400,
          sound: "exhale"
        }
      ],
      question: "¿Qué estrategia practicó Milo para recuperar la calma?",
      choices: [
        {
          emoji: "🌸",
          label: "Oler la flor y soplar la vela",
          best: true,
          feedback: "Muy bien. Respirar lento puede ayudar al cuerpo a sentirse más seguro."
        },
        {
          emoji: "👊",
          label: "Golpear la mesa",
          best: false,
          feedback: "A veces las manos quieren golpear. Una opción más segura es respirar, apretar un cojín o pedir ayuda."
        },
        {
          emoji: "😱",
          label: "Gritar sin parar",
          best: false,
          feedback: "Gritar puede subir la energía. Milo practicó una respiración suave para bajarla poco a poco."
        }
      ]
    },
    {
      id: "empatia",
      title: "Milo acompaña a Luna",
      shortTitle: "Escena 5 de 6",
      setting: "empathy",
      expression: "caring",
      pose: "comfort",
      alt: "Milo acompaña a Luna, una compañera triste, junto a una mesa de dibujo.",
      segments: [
        {
          text: "Luna no encuentra su dibujo y sus ojos se llenan de lágrimas.",
          duration: 4700,
          sound: "drop"
        },
        {
          text: "Milo recuerda que cada persona necesita algo diferente cuando está triste.",
          duration: 5200,
          sound: "soft"
        },
        {
          text: "Se acerca despacio y ofrece ayuda con una voz amable.",
          duration: 4600,
          sound: "chime"
        }
      ],
      question: "¿Qué puede decir Milo para acompañar a Luna con empatía?",
      choices: [
        {
          emoji: "🤝",
          label: "Estoy aquí. ¿Quieres ayuda?",
          best: true,
          feedback: "Excelente. Preguntar y escuchar permite acompañar sin imponer."
        },
        {
          emoji: "🙅",
          label: "No llores, no importa",
          best: false,
          feedback: "A veces queremos animar rápido. Luna podría sentirse más acompañada si Milo valida lo que siente."
        },
        {
          emoji: "🚶",
          label: "Irse sin mirar",
          best: false,
          feedback: "Dar espacio puede servir si la otra persona lo pide. Primero Milo puede preguntar con respeto."
        }
      ]
    },
    {
      id: "validas",
      title: "El arcoíris completo",
      shortTitle: "Escena 6 de 6",
      setting: "finale",
      expression: "happy",
      pose: "open",
      alt: "Milo y Luna miran un arcoíris de emociones en la escuela.",
      segments: [
        {
          text: "Al final del día, Milo mira su arcoíris de emociones.",
          duration: 4300,
          sound: "sparkle"
        },
        {
          text: "Alegría, tristeza, miedo, enojo y calma pueden aparecer en momentos distintos.",
          duration: 5600,
          sound: "chime"
        },
        {
          text: "Todas las emociones son válidas. Milo puede escucharlas, expresarlas y pedir apoyo.",
          duration: 5600,
          sound: "sparkle"
        }
      ],
      question: "¿Cuál es la idea más importante que aprendió Milo?",
      choices: [
        {
          emoji: "🌈",
          label: "Todas las emociones son válidas",
          best: true,
          feedback: "Exacto. Las emociones traen mensajes y podemos responder de formas seguras."
        },
        {
          emoji: "😊",
          label: "Solo hay que sentir alegría",
          best: false,
          feedback: "La alegría es linda, y también necesitamos tristeza, enojo, miedo y calma. Todas tienen lugar."
        },
        {
          emoji: "🙊",
          label: "Siempre hay que ocultarlas",
          best: false,
          feedback: "Ocultarlas puede ser pesado. Expresarlas con seguridad ayuda a pedir apoyo y comprendernos."
        }
      ]
    }
  ];

  const els = {
    app: document.getElementById("app"),
    sceneArt: document.getElementById("sceneArt"),
    subtitle: document.getElementById("subtitle"),
    sceneKicker: document.getElementById("sceneKicker"),
    starStrip: document.getElementById("starStrip"),
    progressFill: document.getElementById("progressFill"),
    progressLabel: document.getElementById("progressLabel"),
    startPanel: document.getElementById("startPanel"),
    startText: document.getElementById("startText"),
    startButton: document.getElementById("startButton"),
    questionLayer: document.getElementById("questionLayer"),
    questionBadge: document.getElementById("questionBadge"),
    questionTitle: document.getElementById("questionTitle"),
    questionText: document.getElementById("questionText"),
    choices: document.getElementById("choices"),
    feedback: document.getElementById("feedback"),
    continueButton: document.getElementById("continueButton"),
    hearQuestionButton: document.getElementById("hearQuestionButton"),
    replayQuestionScene: document.getElementById("replayQuestionScene"),
    finalLayer: document.getElementById("finalLayer"),
    finalScore: document.getElementById("finalScore"),
    playAgainButton: document.getElementById("playAgainButton"),
    finalFullscreenButton: document.getElementById("finalFullscreenButton"),
    playPauseButton: document.getElementById("playPauseButton"),
    replayButton: document.getElementById("replayButton"),
    narrationButton: document.getElementById("narrationButton"),
    musicButton: document.getElementById("musicButton"),
    soundButton: document.getElementById("soundButton"),
    textSizeButton: document.getElementById("textSizeButton"),
    motionButton: document.getElementById("motionButton"),
    fullscreenButton: document.getElementById("fullscreenButton")
  };

  const state = {
    sceneIndex: 0,
    completed: Array(SCENE_COUNT).fill(false),
    started: false,
    playing: false,
    paused: false,
    questionOpen: false,
    answered: false,
    currentSegment: 0,
    narrationOn: true,
    musicOn: true,
    soundOn: true,
    textLarge: false,
    reduceMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  };

  let segmentTimer = 0;
  let segmentStartedAt = 0;
  let segmentDuration = 0;
  let segmentRemaining = 0;
  let audioContext = null;
  let musicInterval = 0;
  let musicStep = 0;

  function safeReadStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function safeWriteStorage() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          sceneIndex: state.sceneIndex,
          completed: state.completed,
          narrationOn: state.narrationOn,
          musicOn: state.musicOn,
          soundOn: state.soundOn,
          textLarge: state.textLarge,
          reduceMotion: state.reduceMotion
        })
      );
    } catch (error) {
      // Storage can be unavailable in some private browsing modes.
    }
  }

  function loadProgress() {
    const saved = safeReadStorage();
    if (!saved) return;

    if (Array.isArray(saved.completed) && saved.completed.length === SCENE_COUNT) {
      state.completed = saved.completed.map(Boolean);
    }

    if (Number.isInteger(saved.sceneIndex)) {
      state.sceneIndex = Math.min(Math.max(saved.sceneIndex, 0), SCENE_COUNT);
    }

    state.narrationOn = saved.narrationOn !== false;
    state.musicOn = saved.musicOn !== false;
    state.soundOn = saved.soundOn !== false;
    state.textLarge = saved.textLarge === true;
    state.reduceMotion = saved.reduceMotion === true || state.reduceMotion;
  }

  function filledStars() {
    return state.completed.filter(Boolean).length;
  }

  function applySettings() {
    els.app.classList.toggle("text-large", state.textLarge);
    els.app.classList.toggle("reduce-motion", state.reduceMotion);
    setPressed(els.narrationButton, state.narrationOn);
    setPressed(els.musicButton, state.musicOn);
    setPressed(els.soundButton, state.soundOn);
    setPressed(els.textSizeButton, state.textLarge);
    setPressed(els.motionButton, state.reduceMotion);
    els.narrationButton.textContent = state.narrationOn ? "🔊 Narración" : "🔇 Narración";
    els.musicButton.textContent = state.musicOn ? "♪ Música" : "♪ Música silenciada";
    els.soundButton.textContent = state.soundOn ? "✦ Sonidos" : "✦ Sonidos silenciados";
    els.textSizeButton.textContent = state.textLarge ? "A Texto normal" : "A+ Texto";
    els.motionButton.textContent = state.reduceMotion ? "● Movimiento reducido" : "◌ Menos movimiento";
  }

  function setPressed(button, value) {
    button.setAttribute("aria-pressed", value ? "true" : "false");
  }

  function updateProgress(extraStep) {
    const visualIndex = Math.min(state.sceneIndex + (extraStep ? 1 : 0), SCENE_COUNT);
    const percent = Math.round((visualIndex / SCENE_COUNT) * 100);
    els.progressFill.style.width = `${percent}%`;

    if (state.sceneIndex >= SCENE_COUNT) {
      els.progressLabel.textContent = "Cuento completo";
      els.sceneKicker.textContent = "Pantalla final";
      return;
    }

    els.progressLabel.textContent = scenes[state.sceneIndex].shortTitle;
    els.sceneKicker.textContent = scenes[state.sceneIndex].title;
  }

  function updateStars() {
    const stars = state.completed
      .map((done) => `<span class="${done ? "filled" : ""}" aria-hidden="true">${done ? "★" : "☆"}</span>`)
      .join("");
    els.starStrip.innerHTML = stars;
    els.starStrip.setAttribute("aria-label", `Estrellas conseguidas: ${filledStars()} de ${SCENE_COUNT}`);
  }

  function initAudio() {
    if (audioContext) {
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }
      return;
    }

    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    audioContext = new AudioCtor();
  }

  function playTone(frequency, duration, gainValue, type, delay) {
    if (!audioContext) return;
    const start = audioContext.currentTime + (delay || 0);
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type || "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(gainValue, 0.0002), start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.04);
  }

  function playSound(kind) {
    if (!state.soundOn) return;
    initAudio();
    if (!audioContext) return;

    const sounds = {
      sparkle: () => {
        playTone(880, 0.18, 0.045, "sine", 0);
        playTone(1175, 0.2, 0.035, "sine", 0.12);
      },
      chime: () => {
        playTone(660, 0.24, 0.04, "triangle", 0);
        playTone(990, 0.28, 0.035, "triangle", 0.16);
      },
      heart: () => {
        playTone(220, 0.12, 0.035, "sine", 0);
        playTone(196, 0.16, 0.03, "sine", 0.22);
      },
      tap: () => playTone(320, 0.08, 0.025, "triangle", 0),
      block: () => {
        playTone(420, 0.08, 0.035, "square", 0);
        playTone(520, 0.08, 0.025, "triangle", 0.11);
      },
      fall: () => {
        playTone(260, 0.12, 0.038, "triangle", 0);
        playTone(180, 0.18, 0.035, "triangle", 0.16);
      },
      inhale: () => {
        playTone(392, 0.55, 0.02, "sine", 0);
        playTone(523, 0.55, 0.018, "sine", 0.28);
      },
      exhale: () => {
        playTone(523, 0.52, 0.02, "sine", 0);
        playTone(392, 0.58, 0.018, "sine", 0.3);
      },
      drop: () => playTone(500, 0.18, 0.026, "sine", 0),
      soft: () => playTone(587, 0.28, 0.018, "sine", 0),
      star: () => {
        playTone(784, 0.16, 0.045, "sine", 0);
        playTone(1046, 0.2, 0.04, "sine", 0.12);
        playTone(1318, 0.28, 0.035, "sine", 0.25);
      }
    };

    if (sounds[kind]) sounds[kind]();
  }

  function startMusic() {
    if (!state.musicOn) return;
    initAudio();
    if (!audioContext || musicInterval) return;

    const notes = [261.63, 329.63, 392, 523.25, 440, 349.23, 392, 329.63];
    musicInterval = window.setInterval(() => {
      if (!state.musicOn || !audioContext) return;
      const base = notes[musicStep % notes.length];
      playTone(base, 0.52, 0.014, "sine", 0);
      playTone(base * 1.5, 0.42, 0.009, "triangle", 0.12);
      musicStep += 1;
    }, 920);
  }

  function stopMusic() {
    window.clearInterval(musicInterval);
    musicInterval = 0;
  }

  function speak(text, options) {
    if (!state.narrationOn || !("speechSynthesis" in window)) return;
    const opts = options || {};
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "es-ES";
    utterance.rate = opts.rate || 0.88;
    utterance.pitch = opts.pitch || 1.08;
    utterance.volume = 1;

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find((voice) => /^es[-_]/i.test(voice.lang));
    if (spanishVoice) utterance.voice = spanishVoice;
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function pauseSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.pause();
    }
  }

  function resumeSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.resume();
    }
  }

  function clearSegmentTimer() {
    window.clearTimeout(segmentTimer);
    segmentTimer = 0;
  }

  function startStory() {
    state.started = true;
    els.startPanel.hidden = true;
    initAudio();
    startMusic();

    if (state.sceneIndex >= SCENE_COUNT) {
      showFinal();
      return;
    }

    playScene(state.sceneIndex);
  }

  function playScene(index) {
    const scene = scenes[index];
    if (!scene) return;

    clearSegmentTimer();
    stopSpeech();
    state.sceneIndex = index;
    state.playing = true;
    state.paused = false;
    state.questionOpen = false;
    state.answered = false;
    state.currentSegment = 0;
    segmentRemaining = 0;

    els.questionLayer.hidden = true;
    els.finalLayer.hidden = true;
    els.continueButton.hidden = true;
    els.feedback.hidden = true;
    els.feedback.className = "feedback";
    els.replayQuestionScene.disabled = false;

    renderScene(scene);
    updateProgress(false);
    updateStars();
    updatePlayButton();
    safeWriteStorage();
    runCurrentSegment();
  }

  function runCurrentSegment() {
    const scene = scenes[state.sceneIndex];
    const segment = scene && scene.segments[state.currentSegment];
    if (!segment) {
      showQuestion();
      return;
    }

    els.subtitle.textContent = segment.text;
    speak(segment.text);
    playSound(segment.sound);

    segmentDuration = state.reduceMotion ? Math.max(segment.duration - 900, 3000) : segment.duration;
    segmentRemaining = segmentDuration;
    segmentStartedAt = Date.now();
    clearSegmentTimer();
    segmentTimer = window.setTimeout(() => {
      state.currentSegment += 1;
      runCurrentSegment();
    }, segmentDuration);
  }

  function pauseStory() {
    if (!state.playing || state.questionOpen) return;
    state.paused = true;
    state.playing = false;
    segmentRemaining = Math.max(600, segmentDuration - (Date.now() - segmentStartedAt));
    clearSegmentTimer();
    pauseSpeech();
    updatePlayButton();
  }

  function resumeStory() {
    if (!state.paused) {
      if (state.questionOpen) {
        replayCurrentScene();
      }
      return;
    }

    state.paused = false;
    state.playing = true;
    resumeSpeech();
    segmentStartedAt = Date.now();
    clearSegmentTimer();
    segmentTimer = window.setTimeout(() => {
      state.currentSegment += 1;
      runCurrentSegment();
    }, segmentRemaining || 1200);
    updatePlayButton();
  }

  function updatePlayButton() {
    if (state.playing) {
      els.playPauseButton.textContent = "⏸ Pausar";
      setPressed(els.playPauseButton, true);
    } else if (state.paused) {
      els.playPauseButton.textContent = "▶ Reanudar";
      setPressed(els.playPauseButton, false);
    } else {
      els.playPauseButton.textContent = "▶ Reproducir";
      setPressed(els.playPauseButton, false);
    }
  }

  function showQuestion() {
    const scene = scenes[state.sceneIndex];
    if (!scene) return;

    clearSegmentTimer();
    state.playing = false;
    state.paused = false;
    state.questionOpen = true;
    state.answered = false;
    updatePlayButton();

    els.questionBadge.textContent = `Pregunta ${state.sceneIndex + 1}`;
    els.questionTitle.textContent = "Tu turno";
    els.questionText.textContent = scene.question;
    els.feedback.hidden = true;
    els.feedback.className = "feedback";
    els.continueButton.hidden = true;
    els.replayQuestionScene.disabled = false;
    els.choices.innerHTML = "";

    scene.choices.forEach((choice, index) => {
      const button = document.createElement("button");
      button.className = "choice-button";
      button.type = "button";
      button.dataset.index = String(index);
      button.setAttribute("aria-label", `${choice.label}. ${choice.best ? "Respuesta recomendada." : "Respuesta para conversar."}`);
      button.innerHTML = `
        <span class="choice-emoji" aria-hidden="true">${choice.emoji}</span>
        <span>${choice.label}</span>
      `;
      button.addEventListener("click", () => chooseAnswer(index));
      els.choices.appendChild(button);
    });

    els.questionLayer.hidden = false;
    updateProgress(false);
    speakQuestionAndChoices();

    window.setTimeout(() => {
      els.hearQuestionButton.focus();
    }, 50);
  }

  function speakQuestionAndChoices() {
    const scene = scenes[state.sceneIndex];
    if (!scene) return;
    const options = scene.choices.map((choice, index) => `Opción ${index + 1}: ${choice.label}.`).join(" ");
    speak(`${scene.question} ${options}`, { rate: 0.84 });
  }

  function chooseAnswer(index) {
    if (state.answered) return;
    const scene = scenes[state.sceneIndex];
    const choice = scene.choices[index];
    if (!choice) return;

    state.answered = true;
    state.completed[state.sceneIndex] = true;
    safeWriteStorage();

    const buttons = els.choices.querySelectorAll(".choice-button");
    buttons.forEach((button) => {
      button.disabled = true;
      if (Number(button.dataset.index) === index) {
        button.classList.add("selected");
      }
    });

    els.feedback.hidden = false;
    els.feedback.className = `feedback ${choice.best ? "" : "neutral"}`.trim();
    els.feedback.innerHTML = `
      <strong>${choice.best ? "¡Muy bien!" : "Buena eleccion para conversar."}</strong>
      <br>${choice.feedback}
    `;
    els.continueButton.hidden = false;
    els.replayQuestionScene.disabled = true;

    updateStars();
    updateProgress(true);
    playSound(choice.best ? "star" : "chime");
    speak(`Elegiste: ${choice.label}. ${choice.feedback}`, { rate: 0.86 });

    window.setTimeout(() => {
      els.continueButton.focus();
    }, 80);
  }

  function continueStory() {
    const next = state.sceneIndex + 1;
    state.sceneIndex = next;
    safeWriteStorage();

    if (next >= SCENE_COUNT) {
      showFinal();
      return;
    }

    playScene(next);
  }

  function showFinal() {
    clearSegmentTimer();
    stopSpeech();
    state.sceneIndex = SCENE_COUNT;
    state.playing = false;
    state.paused = false;
    state.questionOpen = false;
    safeWriteStorage();

    renderScene(scenes[SCENE_COUNT - 1]);
    els.questionLayer.hidden = true;
    els.finalLayer.hidden = false;
    els.subtitle.textContent = "Milo completó su arcoíris de emociones.";
    els.finalScore.textContent = `Conseguiste ${filledStars()} de ${SCENE_COUNT} estrellas por practicar.`;

    updateProgress(true);
    updateStars();
    updatePlayButton();
    playSound("sparkle");
    speak("Cuento completado. Milo practicó reconocer emociones, comunicar necesidades, respirar, acompañar y recordar que todas las emociones son válidas.");

    window.setTimeout(() => {
      els.playAgainButton.focus();
    }, 80);
  }

  function replayCurrentScene() {
    if (state.sceneIndex >= SCENE_COUNT) {
      showFinal();
      return;
    }
    playScene(state.sceneIndex);
  }

  function resetStory() {
    clearSegmentTimer();
    stopSpeech();
    state.sceneIndex = 0;
    state.completed = Array(SCENE_COUNT).fill(false);
    state.started = true;
    state.playing = false;
    state.paused = false;
    state.questionOpen = false;
    state.answered = false;
    els.finalLayer.hidden = true;
    els.questionLayer.hidden = true;
    safeWriteStorage();
    playScene(0);
  }

  function toggleFullscreen() {
    const root = document.documentElement;
    if (!document.fullscreenElement) {
      const request = root.requestFullscreen || root.webkitRequestFullscreen;
      if (request) request.call(root);
      return;
    }

    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) exit.call(document);
  }

  function renderScene(scene) {
    els.sceneArt.innerHTML = `
      <title id="sceneTitle">${escapeHtml(scene.title)}</title>
      <desc id="sceneDesc">${escapeHtml(scene.alt)}</desc>
      ${svgDefs()}
      ${backgroundFor(scene)}
      ${sceneDecor(scene)}
      ${charactersFor(scene)}
      ${foregroundFor(scene)}
    `;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgDefs() {
    return `
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ccefff" />
          <stop offset="100%" stop-color="#f5fbff" />
        </linearGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff2cc" />
          <stop offset="100%" stop-color="#dff5e7" />
        </linearGradient>
        <linearGradient id="miloBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#75dce3" />
          <stop offset="100%" stop-color="#36aebe" />
        </linearGradient>
        <linearGradient id="softWall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fbff" />
          <stop offset="55%" stop-color="#eef8ff" />
          <stop offset="100%" stop-color="#fff5df" />
        </linearGradient>
        <radialGradient id="cheek" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff9db1" stop-opacity=".95" />
          <stop offset="100%" stop-color="#ff9db1" stop-opacity="0" />
        </radialGradient>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#273747" flood-opacity=".2" />
        </filter>
      </defs>
    `;
  }

  function backgroundFor(scene) {
    const backgrounds = {
      bedroom: `
        <rect width="1280" height="720" fill="url(#softWall)" />
        <rect y="505" width="1280" height="215" fill="url(#floorGrad)" />
        <path d="M0 505 H1280" stroke="#c9d8e8" stroke-width="5" />
        <rect x="92" y="92" width="278" height="210" rx="28" fill="#ffffff" stroke="#9ac7de" stroke-width="8" />
        <rect x="116" y="116" width="230" height="162" rx="18" fill="#cdefff" />
        <path d="M231 119 V277 M117 197 H345" stroke="#9ac7de" stroke-width="7" />
        <circle cx="180" cy="156" r="34" fill="#fff3a8" />
        <path d="M545 430 h318 q34 0 34 34 v56 H509 v-54 q0-36 36-36Z" fill="#ffd7c2" stroke="#c87867" stroke-width="7" />
        <rect x="572" y="352" width="220" height="92" rx="24" fill="#aee4f3" stroke="#5aa8bf" stroke-width="7" />
        <rect x="815" y="376" width="150" height="138" rx="20" fill="#ffe88a" stroke="#d4a82d" stroke-width="7" />
        <ellipse cx="701" cy="592" rx="270" ry="55" fill="#b9ead2" opacity=".9" />
        <path d="M1040 168 q56 0 56 56 v176" stroke="#61758b" stroke-width="12" fill="none" stroke-linecap="round" />
        <ellipse cx="1040" cy="172" rx="64" ry="30" fill="#ffd866" stroke="#cf9a28" stroke-width="7" />
        <circle class="hall-light" cx="1040" cy="235" r="58" fill="#fff4a8" opacity=".58" />
      `,
      hallway: `
        <rect width="1280" height="720" fill="#e9f8ff" />
        <path d="M0 126 H1280 V720 H0Z" fill="#f8fbff" />
        <path d="M0 126 L382 310 V720 H0Z" fill="#dff0fa" />
        <path d="M1280 126 L898 310 V720 H1280Z" fill="#fbe9d8" />
        <path d="M382 310 H898 L1024 720 H256Z" fill="#f9f0ce" />
        <path d="M382 310 L256 720 M898 310 L1024 720" stroke="#d5c28d" stroke-width="6" />
        <rect x="88" y="190" width="172" height="270" rx="10" fill="#9bd6e5" stroke="#4d9ab1" stroke-width="7" />
        <rect x="286" y="214" width="150" height="250" rx="10" fill="#ffd778" stroke="#c8951e" stroke-width="7" />
        <rect x="874" y="194" width="170" height="276" rx="10" fill="#b9df9b" stroke="#6ca24d" stroke-width="7" />
        <rect x="1068" y="224" width="136" height="242" rx="10" fill="#f5a5a3" stroke="#bd6360" stroke-width="7" />
        <circle class="hall-light" cx="640" cy="132" r="54" fill="#fff0a8" opacity=".78" />
        <rect x="604" y="96" width="72" height="54" rx="18" fill="#ffe279" stroke="#c9a344" stroke-width="6" />
        <path d="M70 514 H1210" stroke="#d2bd7e" stroke-width="5" stroke-dasharray="18 20" opacity=".8" />
      `,
      classroom: `
        <rect width="1280" height="720" fill="#eef8ff" />
        <rect y="488" width="1280" height="232" fill="#f3dfb8" />
        <path d="M0 488 H1280" stroke="#ccb17c" stroke-width="6" />
        <rect x="96" y="84" width="430" height="250" rx="18" fill="#4f8f71" stroke="#37644f" stroke-width="10" />
        <path d="M138 148 H484 M138 210 H448 M138 272 H392" stroke="#dff8eb" stroke-width="8" stroke-linecap="round" opacity=".9" />
        <rect x="725" y="126" width="358" height="206" rx="22" fill="#ffffff" stroke="#aac9dc" stroke-width="8" />
        <path d="M767 180 C820 142 858 224 914 184 S1012 148 1048 206" fill="none" stroke="#f07874" stroke-width="10" stroke-linecap="round" />
        <rect x="212" y="522" width="856" height="44" rx="20" fill="#bc8c59" />
        <rect x="262" y="560" width="36" height="120" fill="#8f663e" />
        <rect x="982" y="560" width="36" height="120" fill="#8f663e" />
        <ellipse cx="640" cy="684" rx="435" ry="38" fill="#d0b07a" opacity=".45" />
      `,
      calm: `
        <rect width="1280" height="720" fill="#f0fbf7" />
        <path d="M0 500 H1280 V720 H0Z" fill="#e7eed4" />
        <path d="M0 500 H1280" stroke="#cdd9bd" stroke-width="6" />
        <path d="M180 164 q95 -80 190 0" fill="none" stroke="#a8dcd7" stroke-width="18" stroke-linecap="round" />
        <rect x="126" y="168" width="298" height="258" rx="30" fill="#d9f4f1" stroke="#8ac8c1" stroke-width="8" />
        <circle cx="236" cy="260" r="50" fill="#fff4a8" />
        <path d="M206 323 q32 34 68 0" fill="none" stroke="#73948e" stroke-width="8" stroke-linecap="round" />
        <ellipse cx="610" cy="608" rx="320" ry="66" fill="#c6ead7" />
        <ellipse cx="610" cy="594" rx="250" ry="46" fill="#f8fffb" opacity=".82" />
        <rect x="985" y="286" width="94" height="170" rx="38" fill="#ffffff" stroke="#d9c28a" stroke-width="7" />
        <path d="M1032 286 V230" stroke="#5c8f69" stroke-width="10" stroke-linecap="round" />
        <path d="M1032 242 C1000 202 950 218 954 268 C996 270 1020 262 1032 242Z" fill="#9bd887" />
        <path d="M1036 238 C1070 194 1122 216 1112 266 C1072 268 1048 258 1036 238Z" fill="#7fcfb8" />
      `,
      empathy: `
        <rect width="1280" height="720" fill="#fff7ec" />
        <rect y="495" width="1280" height="225" fill="#dff1f7" />
        <path d="M0 495 H1280" stroke="#b9d1dd" stroke-width="6" />
        <rect x="120" y="86" width="270" height="210" rx="24" fill="#ffffff" stroke="#f2b3a2" stroke-width="8" />
        <path d="M160 222 C200 170 232 224 260 182 S330 150 350 230" fill="none" stroke="#5ca9d6" stroke-width="9" stroke-linecap="round" />
        <rect x="760" y="94" width="330" height="230" rx="28" fill="#f0fff7" stroke="#a4d7bc" stroke-width="8" />
        <path d="M820 154 h210 M820 210 h160 M820 266 h228" stroke="#8ab59d" stroke-width="8" stroke-linecap="round" />
        <rect x="336" y="520" width="612" height="50" rx="22" fill="#c28a57" />
        <rect x="390" y="566" width="34" height="114" fill="#94633e" />
        <rect x="862" y="566" width="34" height="114" fill="#94633e" />
        <rect x="575" y="454" width="160" height="112" rx="8" fill="#ffffff" stroke="#9ab2bf" stroke-width="6" />
        <path d="M604 510 q42 -44 88 0" fill="none" stroke="#f07874" stroke-width="8" stroke-linecap="round" />
      `,
      finale: `
        <rect width="1280" height="720" fill="url(#skyGrad)" />
        <rect y="498" width="1280" height="222" fill="#dff5d8" />
        <path d="M0 498 H1280" stroke="#acd39f" stroke-width="6" />
        <rect x="94" y="234" width="300" height="250" rx="20" fill="#ffe0a6" stroke="#bf8d42" stroke-width="8" />
        <path d="M74 238 L244 126 L414 238Z" fill="#f07874" stroke="#b6504e" stroke-width="8" />
        <rect x="192" y="360" width="88" height="124" rx="8" fill="#8cc9de" stroke="#4a91a8" stroke-width="7" />
        <rect x="674" y="252" width="376" height="232" rx="22" fill="#e6f4ff" stroke="#8ebbd8" stroke-width="8" />
        <path d="M648 254 L862 116 L1078 254Z" fill="#a8d989" stroke="#6aa252" stroke-width="8" />
        <circle cx="1110" cy="120" r="52" fill="#fff0a6" />
        <path d="M1108 44 V10 M1108 230 v-34 M1022 120 h-34 M1228 120 h-34 M1048 60 l-28 -28 M1168 184 l28 28 M1168 60 l28 -28 M1048 184 l-28 28" stroke="#f0c64e" stroke-width="9" stroke-linecap="round" />
      `
    };

    return backgrounds[scene.setting] || backgrounds.bedroom;
  }

  function sceneDecor(scene) {
    if (scene.setting === "bedroom") {
      return `
        <g class="emotion-shape">
          <circle cx="822" cy="234" r="34" fill="#ffd45d" />
          <path d="M806 230 h32 M822 214 v32" stroke="#8b6b18" stroke-width="6" stroke-linecap="round" />
        </g>
        <g class="emotion-shape">
          <path d="M440 210 C400 166 458 126 496 170 C532 126 594 166 554 210 L496 268Z" fill="#ff9ab0" />
        </g>
        <g class="emotion-shape">
          <circle cx="940" cy="178" r="30" fill="#a9e6ff" />
          <path d="M926 178 q14 14 28 0" fill="none" stroke="#456678" stroke-width="6" stroke-linecap="round" />
        </g>
      `;
    }

    if (scene.setting === "hallway") {
      return `
        <g opacity=".9">
          <path class="noise-wave" d="M782 238 q64 40 0 80" fill="none" stroke="#f07874" stroke-width="10" stroke-linecap="round" />
          <path class="noise-wave" d="M828 210 q110 68 0 138" fill="none" stroke="#ffd45d" stroke-width="10" stroke-linecap="round" />
          <path class="noise-wave" d="M884 184 q160 96 0 194" fill="none" stroke="#45b7dc" stroke-width="10" stroke-linecap="round" />
        </g>
        <g class="floating-card">
          <rect x="520" y="172" width="132" height="88" rx="18" fill="#ffffff" stroke="#92a9bf" stroke-width="6" />
          <path d="M552 218 h68" stroke="#4f6578" stroke-width="9" stroke-linecap="round" />
        </g>
      `;
    }

    if (scene.setting === "classroom") {
      return `
        <g filter="url(#softShadow)">
          <rect x="828" y="412" width="70" height="70" rx="10" fill="#67c1df" stroke="#2f86a5" stroke-width="5" />
          <rect x="828" y="338" width="70" height="70" rx="10" fill="#ffd45d" stroke="#b98817" stroke-width="5" />
          <rect class="block-piece falling" x="904" y="338" width="70" height="70" rx="10" fill="#f07874" stroke="#ab4c49" stroke-width="5" />
          <rect x="770" y="478" width="70" height="70" rx="10" fill="#8bd86f" stroke="#5b9b42" stroke-width="5" />
          <rect x="914" y="492" width="70" height="70" rx="10" fill="#a993e8" stroke="#7058bf" stroke-width="5" />
        </g>
        <g class="emotion-shape">
          <path d="M390 390 C360 350 388 318 422 332 C438 296 494 308 490 354 C532 360 532 414 488 420 H418 C398 420 384 406 390 390Z" fill="#ffd2c2" stroke="#f07874" stroke-width="6" />
          <path d="M422 382 h40" stroke="#7b3f3e" stroke-width="7" stroke-linecap="round" />
        </g>
      `;
    }

    if (scene.setting === "calm") {
      return `
        <circle class="breath-ring" cx="640" cy="380" r="155" fill="none" stroke="#7fcfb8" stroke-width="20" opacity=".42" />
        <circle class="breath-ring" cx="640" cy="380" r="210" fill="none" stroke="#9ab8ff" stroke-width="14" opacity=".28" />
        <g class="calm-flower" transform="translate(852 400)">
          <path d="M0 72 V0" stroke="#539969" stroke-width="12" stroke-linecap="round" />
          <ellipse cx="-24" cy="-10" rx="25" ry="34" fill="#ff9ab0" />
          <ellipse cx="24" cy="-10" rx="25" ry="34" fill="#ff9ab0" />
          <ellipse cx="0" cy="-36" rx="25" ry="34" fill="#ffd45d" />
          <circle cx="0" cy="-12" r="18" fill="#fff5bf" />
        </g>
        <g transform="translate(920 466)">
          <rect x="0" y="0" width="52" height="96" rx="18" fill="#ffffff" stroke="#d2b878" stroke-width="6" />
          <path d="M26 2 C7 -24 45 -24 26 2Z" fill="#ffca55" />
        </g>
      `;
    }

    if (scene.setting === "empathy") {
      return `
        <g class="emotion-shape">
          <path d="M852 402 C810 360 866 320 904 360 C942 320 1002 360 958 404 L904 456Z" fill="#b7e3ff" stroke="#5ca9d6" stroke-width="7" />
        </g>
        <g class="emotion-shape">
          <circle cx="760" cy="418" r="20" fill="#7bbce4" opacity=".85" />
          <path d="M760 438 C736 462 742 494 760 500 C778 494 784 462 760 438Z" fill="#7bbce4" opacity=".85" />
        </g>
      `;
    }

    if (scene.setting === "finale") {
      return `
        <g fill="none" stroke-linecap="round" opacity=".94">
          <path class="rainbow-line" d="M276 448 C402 118 878 118 1004 448" stroke="#f07874" stroke-width="28" />
          <path class="rainbow-line" d="M326 448 C436 178 844 178 954 448" stroke="#ffd45d" stroke-width="28" />
          <path class="rainbow-line" d="M376 448 C470 236 810 236 904 448" stroke="#62c48a" stroke-width="28" />
          <path class="rainbow-line" d="M426 448 C504 292 776 292 854 448" stroke="#45b7dc" stroke-width="28" />
          <path class="rainbow-line" d="M476 448 C536 346 744 346 804 448" stroke="#a993e8" stroke-width="28" />
        </g>
        <g class="emotion-shape">
          <circle cx="224" cy="184" r="46" fill="#fff5bf" stroke="#d8ac27" stroke-width="7" />
          <path d="M202 186 q22 22 44 0" stroke="#735d18" stroke-width="7" fill="none" stroke-linecap="round" />
          <circle cx="210" cy="170" r="5" fill="#735d18" />
          <circle cx="238" cy="170" r="5" fill="#735d18" />
        </g>
        <g class="emotion-shape">
          <circle cx="1050" cy="210" r="44" fill="#ffd2c2" stroke="#ce7b71" stroke-width="7" />
          <path d="M1030 216 q20 -18 40 0" stroke="#735050" stroke-width="7" fill="none" stroke-linecap="round" />
          <circle cx="1036" cy="194" r="5" fill="#735050" />
          <circle cx="1064" cy="194" r="5" fill="#735050" />
        </g>
      `;
    }

    return "";
  }

  function charactersFor(scene) {
    if (scene.setting === "empathy") {
      return `
        ${miloSvg(390, 330, 1.02, scene.expression, scene.pose)}
        ${lunaSvg(720, 335, 1.02, "sad")}
      `;
    }

    if (scene.setting === "finale") {
      return `
        ${miloSvg(430, 374, 0.96, scene.expression, scene.pose)}
        ${lunaSvg(710, 372, 0.95, "happy")}
      `;
    }

    if (scene.setting === "hallway") {
      return miloSvg(470, 352, 1.05, scene.expression, scene.pose);
    }

    if (scene.setting === "classroom") {
      return miloSvg(460, 350, 1.03, scene.expression, scene.pose);
    }

    if (scene.setting === "calm") {
      return miloSvg(500, 338, 1.08, scene.expression, scene.pose);
    }

    return miloSvg(510, 344, 1.08, scene.expression, scene.pose);
  }

  function foregroundFor(scene) {
    if (scene.setting === "hallway") {
      return `
        <ellipse cx="580" cy="640" rx="190" ry="34" fill="#8f7a4f" opacity=".22" />
      `;
    }

    if (scene.setting === "calm") {
      return `
        <path d="M112 620 C238 568 360 662 500 612 C620 568 760 652 912 612 C1044 578 1138 604 1228 638" fill="none" stroke="#b5d7a8" stroke-width="26" stroke-linecap="round" opacity=".7" />
      `;
    }

    return "";
  }

  function miloSvg(x, y, scale, expression, pose) {
    const face = miloFace(expression);
    const arms = miloArms(pose);
    const extras = miloExtras(pose);

    return `
      <g class="milo" transform="translate(${x} ${y}) scale(${scale})" filter="url(#softShadow)">
        <g class="milo-body">
          ${arms.back}
          <path d="M70 70 C48 28 78 10 96 48" fill="#8bd86f" stroke="#2f7b66" stroke-width="7" stroke-linejoin="round" />
          <path d="M170 70 C192 28 162 10 144 48" fill="#8bd86f" stroke="#2f7b66" stroke-width="7" stroke-linejoin="round" />
          <ellipse cx="120" cy="124" rx="82" ry="76" fill="url(#miloBody)" stroke="#1c8091" stroke-width="8" />
          <circle cx="78" cy="102" r="13" fill="#7ee093" opacity=".9" />
          <circle cx="164" cy="126" r="11" fill="#7ee093" opacity=".9" />
          <circle cx="114" cy="68" r="8" fill="#b9f3ff" opacity=".95" />
          <ellipse cx="82" cy="195" rx="30" ry="16" fill="#278394" />
          <ellipse cx="158" cy="195" rx="30" ry="16" fill="#278394" />
          ${arms.front}
          ${face}
          ${extras}
        </g>
      </g>
    `;
  }

  function miloFace(expression) {
    const cheeks = `
      <circle cx="70" cy="132" r="18" fill="url(#cheek)" />
      <circle cx="170" cy="132" r="18" fill="url(#cheek)" />
    `;

    const eyeOpen = `
      <circle cx="88" cy="110" r="18" fill="#ffffff" />
      <circle cx="152" cy="110" r="18" fill="#ffffff" />
      <circle cx="92" cy="113" r="7" fill="#25313b" />
      <circle cx="148" cy="113" r="7" fill="#25313b" />
    `;

    if (expression === "calm") {
      return `
        ${cheeks}
        <path d="M72 112 q18 18 36 0" fill="none" stroke="#25313b" stroke-width="7" stroke-linecap="round" />
        <path d="M132 112 q18 18 36 0" fill="none" stroke="#25313b" stroke-width="7" stroke-linecap="round" />
        <path d="M90 146 q30 18 60 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
      `;
    }

    if (expression === "worried") {
      return `
        ${cheeks}
        ${eyeOpen}
        <path d="M72 88 q18 -12 36 0 M132 88 q18 -12 36 0" fill="none" stroke="#25313b" stroke-width="7" stroke-linecap="round" />
        <path d="M88 154 q32 -22 64 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
      `;
    }

    if (expression === "frustrated") {
      return `
        ${cheeks}
        ${eyeOpen}
        <path d="M70 90 l38 16 M170 90 l-38 16" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
        <path d="M86 154 q34 -18 68 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
      `;
    }

    if (expression === "caring") {
      return `
        ${cheeks}
        ${eyeOpen}
        <path d="M78 92 q12 -8 26 0 M136 92 q14 -8 28 0" fill="none" stroke="#25313b" stroke-width="6" stroke-linecap="round" opacity=".75" />
        <path d="M88 145 q32 22 64 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
      `;
    }

    if (expression === "curious") {
      return `
        ${cheeks}
        ${eyeOpen}
        <path d="M94 148 q26 12 52 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
        <path d="M74 88 q16 -10 34 0" fill="none" stroke="#25313b" stroke-width="6" stroke-linecap="round" />
      `;
    }

    return `
      ${cheeks}
      ${eyeOpen}
      <path d="M82 144 q38 28 76 0" fill="none" stroke="#25313b" stroke-width="8" stroke-linecap="round" />
    `;
  }

  function miloArms(pose) {
    if (pose === "ears") {
      return {
        back: "",
        front: `
          <path class="milo-arm-left" d="M60 126 C20 98 38 62 76 76" fill="none" stroke="#36aebe" stroke-width="24" stroke-linecap="round" />
          <path class="milo-arm-right" d="M180 126 C220 98 202 62 164 76" fill="none" stroke="#36aebe" stroke-width="24" stroke-linecap="round" />
        `
      };
    }

    if (pose === "clenched") {
      return {
        back: "",
        front: `
          <path class="milo-arm-left" d="M58 144 C22 150 24 188 62 184" fill="none" stroke="#36aebe" stroke-width="24" stroke-linecap="round" />
          <path class="milo-arm-right" d="M182 144 C218 150 216 188 178 184" fill="none" stroke="#36aebe" stroke-width="24" stroke-linecap="round" />
          <circle cx="55" cy="184" r="16" fill="#278394" />
          <circle cx="185" cy="184" r="16" fill="#278394" />
        `
      };
    }

    if (pose === "breathing" || pose === "belly") {
      return {
        back: "",
        front: `
          <path class="milo-arm-left" d="M58 146 C82 172 100 168 113 150" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
          <path class="milo-arm-right" d="M182 146 C158 172 140 168 127 150" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
        `
      };
    }

    if (pose === "comfort") {
      return {
        back: "",
        front: `
          <path class="milo-arm-left" d="M58 146 C22 158 28 202 70 194" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
          <path class="milo-arm-right" d="M180 140 C230 138 250 160 264 188" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
        `
      };
    }

    if (pose === "open") {
      return {
        back: "",
        front: `
          <path class="milo-arm-left" d="M58 134 C22 104 10 144 40 172" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
          <path class="milo-arm-right" d="M182 134 C218 104 230 144 200 172" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
        `
      };
    }

    return {
      back: "",
      front: `
        <path class="milo-arm-left" d="M58 138 C26 156 34 190 70 180" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
        <path class="milo-arm-right" d="M182 138 C214 156 206 190 170 180" fill="none" stroke="#36aebe" stroke-width="22" stroke-linecap="round" />
      `
    };
  }

  function miloExtras(pose) {
    if (pose === "belly") {
      return `
        <g class="emotion-shape">
          <path d="M120 165 C100 146 128 130 144 150 C162 130 190 150 164 176 L144 194Z" fill="#ffd45d" opacity=".9" />
        </g>
      `;
    }

    if (pose === "breathing") {
      return `
        <circle class="breath-ring" cx="120" cy="150" r="48" fill="none" stroke="#ffffff" stroke-width="7" opacity=".75" />
      `;
    }

    return "";
  }

  function lunaSvg(x, y, scale, expression) {
    const sad = expression === "sad";
    return `
      <g class="luna" transform="translate(${x} ${y}) scale(${scale})" filter="url(#softShadow)">
        <g class="luna-body">
          <path d="M82 178 C78 226 150 226 146 178" fill="#5fa8e0" stroke="#346f9d" stroke-width="7" />
          <path d="M60 178 C34 202 50 232 84 212" fill="none" stroke="#b97958" stroke-width="18" stroke-linecap="round" />
          <path d="M168 178 C196 202 178 232 146 212" fill="none" stroke="#b97958" stroke-width="18" stroke-linecap="round" />
          <circle cx="114" cy="104" r="58" fill="#c98862" stroke="#8e5741" stroke-width="7" />
          <path d="M62 100 C72 28 156 20 172 100 C140 78 104 78 62 100Z" fill="#4d3440" />
          <circle cx="94" cy="112" r="9" fill="#2d2630" />
          <circle cx="134" cy="112" r="9" fill="#2d2630" />
          ${
            sad
              ? `<path d="M92 142 q22 -16 44 0" fill="none" stroke="#2d2630" stroke-width="7" stroke-linecap="round" />
                 <path d="M82 128 C64 154 66 178 86 184 C102 172 98 150 82 128Z" fill="#78bee7" opacity=".9" />`
              : `<path d="M88 138 q26 22 52 0" fill="none" stroke="#2d2630" stroke-width="7" stroke-linecap="round" />`
          }
          <path d="M76 92 C88 52 140 48 154 92" fill="none" stroke="#3b2631" stroke-width="18" stroke-linecap="round" />
          <ellipse cx="88" cy="228" rx="26" ry="13" fill="#315a83" />
          <ellipse cx="140" cy="228" rx="26" ry="13" fill="#315a83" />
        </g>
      </g>
    `;
  }

  function bindEvents() {
    els.startButton.addEventListener("click", startStory);
    els.playPauseButton.addEventListener("click", () => {
      if (!state.started) {
        startStory();
        return;
      }
      if (state.playing) {
        pauseStory();
      } else {
        resumeStory();
      }
    });
    els.replayButton.addEventListener("click", () => {
      if (!state.started) {
        startStory();
        return;
      }
      replayCurrentScene();
    });
    els.replayQuestionScene.addEventListener("click", replayCurrentScene);
    els.continueButton.addEventListener("click", continueStory);
    els.hearQuestionButton.addEventListener("click", speakQuestionAndChoices);
    els.playAgainButton.addEventListener("click", resetStory);
    els.fullscreenButton.addEventListener("click", toggleFullscreen);
    els.finalFullscreenButton.addEventListener("click", toggleFullscreen);

    els.narrationButton.addEventListener("click", () => {
      state.narrationOn = !state.narrationOn;
      if (!state.narrationOn) stopSpeech();
      applySettings();
      safeWriteStorage();
    });

    els.musicButton.addEventListener("click", () => {
      state.musicOn = !state.musicOn;
      if (state.musicOn) {
        startMusic();
      } else {
        stopMusic();
      }
      applySettings();
      safeWriteStorage();
    });

    els.soundButton.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      applySettings();
      safeWriteStorage();
    });

    els.textSizeButton.addEventListener("click", () => {
      state.textLarge = !state.textLarge;
      applySettings();
      safeWriteStorage();
    });

    els.motionButton.addEventListener("click", () => {
      state.reduceMotion = !state.reduceMotion;
      applySettings();
      safeWriteStorage();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.playing) {
        pauseStory();
      }
    });

    if ("speechSynthesis" in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        // The next narration will use the newly loaded voice list.
      };
    }
  }

  function init() {
    loadProgress();
    applySettings();
    updateStars();
    updateProgress(false);

    if (state.sceneIndex >= SCENE_COUNT) {
      renderScene(scenes[SCENE_COUNT - 1]);
      els.startButton.textContent = "Ver resultado";
      els.startText.textContent = "Hay un cuento completado guardado temporalmente en este navegador.";
    } else {
      renderScene(scenes[state.sceneIndex]);
      if (state.sceneIndex > 0 || filledStars() > 0) {
        els.startButton.textContent = "Continuar cuento";
        els.startText.textContent = "Hay un avance guardado temporalmente en este navegador.";
      }
    }

    bindEvents();
  }

  init();
})();
