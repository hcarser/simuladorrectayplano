 document.addEventListener('DOMContentLoaded', () => {
            // Vistas y botones principales
            const menuView = document.getElementById('menu-view');
            const rectaView = document.getElementById('recta-view');
            const planoView = document.getElementById('plano-view');
            const showRectaBtn = document.getElementById('show-recta');
            const showPlanoBtn = document.getElementById('show-plano');
            const backButtons = document.querySelectorAll('.back-to-menu');

            function showView(view) {
                menuView.classList.add('hidden');
                rectaView.classList.add('hidden');
                planoView.classList.add('hidden');
                view.classList.remove('hidden');
            }

            showRectaBtn.addEventListener('click', () => {
                showView(rectaView);
                initRectaNumerica();
            });
            showPlanoBtn.addEventListener('click', () => {
                showView(planoView);
                initPlanoCartesiano();
                mision1Btn.click();
            });
            backButtons.forEach(btn => {
                btn.addEventListener('click', () => showView(menuView));
            });

            // --- LÓGICA DE LA RECTA NUMÉRICA ---
            const rectaCanvas = document.getElementById('rectaCanvas');
            const rectaCtx = rectaCanvas.getContext('2d');
            const numeroInput = document.getElementById('numero-input');
            const ubicarBtn = document.getElementById('ubicar-btn');
            const operacionSelect = document.getElementById('operacion-select');
            const operandoInput = document.getElementById('operando-input');
            const calcularBtn = document.getElementById('calcular-btn');
            const resetRectaBtn = document.getElementById('reset-recta-btn');
            const posicionActualRecta = document.getElementById('posicion-actual-recta');

            let posicionActual = 0;
            let escalaRecta = 30;
            const rangoRecta = 12;
            const coloresRecta = ['#3b82f6', '#10b981', '#ef4444', '#f97316', '#8b5cf6'];
            let colorIndexRecta = 0;

            function initRectaNumerica() {
                const container = rectaCanvas.parentElement;
                rectaCanvas.width = container.clientWidth;
                rectaCanvas.height = container.clientHeight;
                escalaRecta = rectaCanvas.width / (rangoRecta * 2.5);
                posicionActual = 0;
                colorIndexRecta = 0;
                posicionActualRecta.textContent = 0;
                dibujarRecta();
            }

            function dibujarRecta() {
                rectaCtx.clearRect(0, 0, rectaCanvas.width, rectaCanvas.height);
                const centerY = rectaCanvas.height / 2;
                const centerX = rectaCanvas.width / 2;
                rectaCtx.beginPath();
                rectaCtx.moveTo(0, centerY);
                rectaCtx.lineTo(rectaCanvas.width, centerY);
                rectaCtx.strokeStyle = '#374151';
                rectaCtx.lineWidth = 2;
                rectaCtx.stroke();
                for (let i = -rangoRecta; i <= rangoRecta; i++) {
                    const x = centerX + i * escalaRecta;
                    rectaCtx.beginPath();
                    rectaCtx.moveTo(x, centerY - 10);
                    rectaCtx.lineTo(x, centerY + 10);
                    rectaCtx.stroke();
                    rectaCtx.fillStyle = '#4b5563';
                    rectaCtx.font = '14px Inter';
                    rectaCtx.textAlign = 'center';
                    rectaCtx.fillText(i, x, centerY + 30);
                }
                const origenX = centerX + posicionActual * escalaRecta;
                rectaCtx.beginPath();
                rectaCtx.arc(origenX, centerY, 6, 0, Math.PI * 2);
                rectaCtx.fillStyle = '#000';
                rectaCtx.fill();
            }

            function dibujarArco(inicio, fin, color) {
                const centerX = rectaCanvas.width / 2;
                const centerY = rectaCanvas.height / 2;
                const startX = centerX + inicio * escalaRecta;
                const endX = centerX + fin * escalaRecta;
                const arcoCenterX = (startX + endX) / 2;
                const radio = Math.abs(endX - startX) / 2;
                const anguloInicio = fin > inicio ? Math.PI : 0;
                const anguloFin = fin > inicio ? 0 : Math.PI;
                rectaCtx.beginPath();
                rectaCtx.arc(arcoCenterX, centerY, radio, anguloInicio, anguloFin, fin < inicio);
                rectaCtx.strokeStyle = color;
                rectaCtx.lineWidth = 3;
                rectaCtx.stroke();
                const angle = fin > inicio ? 0 : Math.PI;
                rectaCtx.save();
                rectaCtx.translate(endX, centerY);
                rectaCtx.rotate(angle);
                rectaCtx.beginPath();
                rectaCtx.moveTo(0, 0);
                rectaCtx.lineTo(-10, -5);
                rectaCtx.lineTo(-10, 5);
                rectaCtx.closePath();
                rectaCtx.fillStyle = color;
                rectaCtx.fill();
                rectaCtx.restore();
            }
            
            ubicarBtn.addEventListener('click', () => {
                const valor = parseFloat(numeroInput.value);
                if (isNaN(valor)) return;
                dibujarRecta();
                const color = coloresRecta[colorIndexRecta % coloresRecta.length];
                colorIndexRecta++;
                dibujarArco(0, valor, color);
                posicionActual = valor;
                posicionActualRecta.textContent = posicionActual;
                numeroInput.value = '';
            });

            calcularBtn.addEventListener('click', () => {
                const operando = parseFloat(operandoInput.value);
                if (isNaN(operando)) return;
                const operacion = operacionSelect.value;
                const inicio = posicionActual;
                let fin = (operacion === 'sumar') ? posicionActual + operando : posicionActual - operando;
                const color = coloresRecta[colorIndexRecta % coloresRecta.length];
                colorIndexRecta++;
                dibujarArco(inicio, fin, color);
                posicionActual = fin;
                posicionActualRecta.textContent = posicionActual;
                operandoInput.value = '';
            });

            resetRectaBtn.addEventListener('click', initRectaNumerica);

            // --- LÓGICA DEL PLANO CARTESIANO ---
            const planoCanvas = document.getElementById('planoCanvas');
            const planoCtx = planoCanvas.getContext('2d');
            const mision1Btn = document.getElementById('mision1-btn');
            const mision2Btn = document.getElementById('mision2-btn');
            const mision3Btn = document.getElementById('mision3-btn');
            const mision1Controls = document.getElementById('mision1-controls');
            const mision2Controls = document.getElementById('mision2-controls');
            const mision3Controls = document.getElementById('mision3-controls');
            
            // Mision 1
            const figuraNombreEl = document.getElementById('figura-nombre');
            const mision1FeedbackEl = document.getElementById('mision1-feedback');
            const siguienteFiguraBtn = document.getElementById('siguiente-figura-btn');
            const mision1CoordX = document.getElementById('mision1-coord-x');
            const mision1CoordY = document.getElementById('mision1-coord-y');
            const verificarCoordBtn = document.getElementById('verificar-coord-btn');
            const resetMision1Btn = document.getElementById('reset-mision1-btn');

            // Mision 2
            const coordXInput = document.getElementById('coord-x');
            const coordYInput = document.getElementById('coord-y');
            const addPointBtn = document.getElementById('add-point-btn');
            const resetPlanoBtn = document.getElementById('reset-plano-btn');
            const listaCoordsEl = document.getElementById('lista-coords');
            
            // Mision 3
            const targetCoordEl = document.getElementById('target-coord');
            const mision3FeedbackEl = document.getElementById('mision3-feedback');
            const siguientePuntoBtn = document.getElementById('siguiente-punto-btn');

            let escalaPlano = 30;
            const rangoPlano = 10;
            let modoPlano = 'mision1';
            let puntosMision2 = [];
            
            const figuras = [
                { nombre: "Casa 🏠" }, { nombre: "Árbol 🌳" },
                { nombre: "Coche 🚗" }, { nombre: "Cohete 🚀" },
                { nombre: "Sol ☀️" }, { nombre: "Corazón ❤️" },
                { nombre: "Pizza 🍕" }, { nombre: "Fantasma 👻" },
                { nombre: "Robot 🤖" }, { nombre: "Estrella ⭐" }
            ];
            let figuraActual;
            let puntoEncontradoM1 = false;
            let targetPointM3;
            let puntoEncontradoM3 = false;

            function initPlanoCartesiano() {
                const container = planoCanvas.parentElement;
                planoCanvas.width = container.clientWidth;
                planoCanvas.height = container.clientHeight;
                escalaPlano = Math.min(planoCanvas.width, planoCanvas.height) / (rangoPlano * 2.2);
                dibujarPlano();
            }

            function toCanvasX(x) { return planoCanvas.width / 2 + x * escalaPlano; }
            function toCanvasY(y) { return planoCanvas.height / 2 - y * escalaPlano; }
            function fromCanvasX(cx) { return Math.round((cx - planoCanvas.width / 2) / escalaPlano); }
            function fromCanvasY(cy) { return Math.round((planoCanvas.height / 2 - cy) / escalaPlano); }

            function dibujarPlano() {
                planoCtx.clearRect(0, 0, planoCanvas.width, planoCanvas.height);
                const centerX = planoCanvas.width / 2;
                const centerY = planoCanvas.height / 2;
                planoCtx.strokeStyle = '#e5e7eb';
                planoCtx.lineWidth = 1;
                for (let i = -rangoPlano; i <= rangoPlano; i++) {
                    planoCtx.beginPath();
                    planoCtx.moveTo(toCanvasX(i), 0);
                    planoCtx.lineTo(toCanvasX(i), planoCanvas.height);
                    planoCtx.stroke();
                    planoCtx.beginPath();
                    planoCtx.moveTo(0, toCanvasY(i));
                    planoCtx.lineTo(planoCanvas.width, toCanvasY(i));
                    planoCtx.stroke();
                }
                planoCtx.strokeStyle = '#374151';
                planoCtx.lineWidth = 2;
                planoCtx.beginPath();
                planoCtx.moveTo(0, centerY);
                planoCtx.lineTo(planoCanvas.width, centerY);
                planoCtx.stroke();
                planoCtx.beginPath();
                planoCtx.moveTo(centerX, 0);
                planoCtx.lineTo(centerX, planoCanvas.height);
                planoCtx.stroke();
                planoCtx.fillStyle = '#4b5563';
                planoCtx.font = '12px Inter';
                planoCtx.textAlign = 'center';
                planoCtx.textBaseline = 'middle';
                for (let i = -rangoPlano; i <= rangoPlano; i++) {
                    if (i !== 0) {
                        planoCtx.fillText(i, toCanvasX(i), centerY + 15);
                        planoCtx.fillText(i, centerX - 15, toCanvasY(i));
                    }
                }
                planoCtx.fillText("X", planoCanvas.width - 10, centerY + 15);
                planoCtx.fillText("Y", centerX - 15, 10);
            }

            function dibujarPunto(x, y, color = 'red', size = 5) {
                planoCtx.beginPath();
                planoCtx.arc(toCanvasX(x), toCanvasY(y), size, 0, 2 * Math.PI);
                planoCtx.fillStyle = color;
                planoCtx.fill();
                planoCtx.fillStyle = '#000';
                planoCtx.font = 'bold 14px Inter';
                planoCtx.fillText(`(${x},${y})`, toCanvasX(x) + 10, toCanvasY(y) - 10);
            }

            function dibujarDesplazamiento(x, y) {
                planoCtx.beginPath();
                planoCtx.setLineDash([5, 5]);
                planoCtx.moveTo(toCanvasX(0), toCanvasY(0));
                planoCtx.lineTo(toCanvasX(x), toCanvasY(0));
                planoCtx.strokeStyle = 'blue';
                planoCtx.lineWidth = 2;
                planoCtx.stroke();
                planoCtx.beginPath();
                planoCtx.moveTo(toCanvasX(x), toCanvasY(0));
                planoCtx.lineTo(toCanvasX(x), toCanvasY(y));
                planoCtx.strokeStyle = 'green';
                planoCtx.stroke();
                planoCtx.setLineDash([]);
            }

            function setActiveButton(activeBtn) {
                [mision1Btn, mision2Btn, mision3Btn].forEach(btn => {
                    btn.classList.remove('ring-2', 'ring-offset-2');
                    btn.classList.remove('ring-teal-500', 'ring-cyan-500', 'ring-indigo-500');
                });
                activeBtn.classList.add('ring-2', 'ring-offset-2');
                if (activeBtn === mision1Btn) activeBtn.classList.add('ring-teal-500');
                if (activeBtn === mision2Btn) activeBtn.classList.add('ring-cyan-500');
                if (activeBtn === mision3Btn) activeBtn.classList.add('ring-indigo-500');
            }
            
            mision1Btn.addEventListener('click', () => {
                modoPlano = 'mision1';
                mision1Controls.classList.remove('hidden');
                mision2Controls.classList.add('hidden');
                mision3Controls.classList.add('hidden');
                setActiveButton(mision1Btn);
                iniciarNuevaFigura();
            });

            mision2Btn.addEventListener('click', () => {
                modoPlano = 'mision2';
                mision2Controls.classList.remove('hidden');
                mision1Controls.classList.add('hidden');
                mision3Controls.classList.add('hidden');
                setActiveButton(mision2Btn);
                resetPlanoMision2();
            });
            
            mision3Btn.addEventListener('click', () => {
                modoPlano = 'mision3';
                mision3Controls.classList.remove('hidden');
                mision1Controls.classList.add('hidden');
                mision2Controls.classList.add('hidden');
                setActiveButton(mision3Btn);
                iniciarMision3();
            });

            // --- Lógica Misión 1 ---
            function getRandomInt(min, max) {
                min = Math.ceil(min);
                max = Math.floor(max);
                return Math.floor(Math.random() * (max - min + 1)) + min;
            }

            function dibujarFiguraEmoji(figura) {
                planoCtx.font = `${escalaPlano * 1.5}px Inter`;
                planoCtx.textAlign = 'center';
                planoCtx.textBaseline = 'middle';
                const emoji = figura.nombre.split(' ')[1];
                planoCtx.fillText(emoji, toCanvasX(figura.punto.x), toCanvasY(figura.punto.y));
            }

            function iniciarNuevaFigura() {
                let figuraTemplate = figuras[Math.floor(Math.random() * figuras.length)];
                figuraActual = {
                    nombre: figuraTemplate.nombre,
                    punto: { x: getRandomInt(-9, 9), y: getRandomInt(-9, 9) }
                };
                puntoEncontradoM1 = false;
                figuraNombreEl.textContent = figuraActual.nombre.split(' ')[0];
                mision1FeedbackEl.textContent = '';
                siguienteFiguraBtn.classList.add('hidden');
                actualizarUIMision1();
            }
            
            function reiniciarFiguraActual() {
                puntoEncontradoM1 = false;
                mision1FeedbackEl.textContent = 'Figura reiniciada. ¡Inténtalo de nuevo!';
                mision1FeedbackEl.style.color = 'blue';
                siguienteFiguraBtn.classList.add('hidden');
                actualizarUIMision1();
                setTimeout(() => { mision1FeedbackEl.textContent = ''; }, 2000);
            }

            function actualizarUIMision1() {
                dibujarPlano();
                if (figuraActual) {
                    dibujarFiguraEmoji(figuraActual);
                }
            }

            function verificarCoordenadasM1(coordX, coordY) {
                if (puntoEncontradoM1) return;
                if (figuraActual.punto.x === coordX && figuraActual.punto.y === coordY) {
                    puntoEncontradoM1 = true;
                    mision1FeedbackEl.textContent = `¡Correcto! Encontraste la ${figuraActual.nombre.split(' ')[0]}.`;
                    mision1FeedbackEl.style.color = 'green';
                    siguienteFiguraBtn.classList.remove('hidden');
                    planoCtx.beginPath();
                    planoCtx.arc(toCanvasX(coordX), toCanvasY(coordY), escalaPlano, 0, 2 * Math.PI);
                    planoCtx.strokeStyle = 'rgba(34, 197, 94, 0.5)';
                    planoCtx.lineWidth = 4;
                    planoCtx.stroke();
                } else {
                    mision1FeedbackEl.textContent = `Intenta de nuevo. Esa no es la ubicación correcta.`;
                    mision1FeedbackEl.style.color = 'red';
                }
                setTimeout(() => { if(!puntoEncontradoM1) mision1FeedbackEl.textContent = ''; }, 2500);
            }

            verificarCoordBtn.addEventListener('click', () => {
                const x = parseInt(mision1CoordX.value, 10);
                const y = parseInt(mision1CoordY.value, 10);
                if (isNaN(x) || isNaN(y)) {
                    mision1FeedbackEl.textContent = 'Por favor, introduce coordenadas válidas.';
                    mision1FeedbackEl.style.color = 'red';
                    return;
                }
                verificarCoordenadasM1(x, y);
                mision1CoordX.value = '';
                mision1CoordY.value = '';
                mision1CoordX.focus();
            });
            
            siguienteFiguraBtn.addEventListener('click', iniciarNuevaFigura);
            resetMision1Btn.addEventListener('click', reiniciarFiguraActual);

            // --- Lógica Misión 2 ---
            function resetPlanoMision2() {
                puntosMision2 = [];
                coordXInput.value = '';
                coordYInput.value = '';
                actualizarListaPuntos();
                dibujarPlano();
            }

            function actualizarListaPuntos() {
                listaCoordsEl.innerHTML = '';
                if (puntosMision2.length === 0) {
                    listaCoordsEl.innerHTML = '<li class="text-gray-500">Aún no hay puntos.</li>';
                } else {
                    puntosMision2.forEach(p => {
                        const li = document.createElement('li');
                        li.className = 'bg-gray-200 px-3 py-1 rounded-full';
                        li.textContent = `(${p.x}, ${p.y})`;
                        listaCoordsEl.appendChild(li);
                    });
                }
            }
            
            addPointBtn.addEventListener('click', () => {
                if (puntosMision2.length >= 10) {
                    alert('Ya has colocado el máximo de 10 puntos.');
                    return;
                }
                const x = parseFloat(coordXInput.value);
                const y = parseFloat(coordYInput.value);
                if (isNaN(x) || isNaN(y)) {
                    alert('Por favor, introduce coordenadas válidas.');
                    return;
                }
                puntosMision2.push({x, y});
                dibujarPlano();
                puntosMision2.forEach(p => dibujarPunto(p.x, p.y, '#0891b2'));
                dibujarDesplazamiento(x, y);
                dibujarPunto(x, y, '#06b6d4', 7);
                actualizarListaPuntos();
                coordXInput.value = '';
                coordYInput.value = '';
                coordXInput.focus();
            });

            resetPlanoBtn.addEventListener('click', resetPlanoMision2);
            
            // --- Lógica Misión 3 ---
            function iniciarMision3() {
                puntoEncontradoM3 = false;
                targetPointM3 = { x: getRandomInt(-9, 9), y: getRandomInt(-9, 9) };
                targetCoordEl.textContent = `(${targetPointM3.x}, ${targetPointM3.y})`;
                mision3FeedbackEl.textContent = '';
                siguientePuntoBtn.classList.add('hidden');
                dibujarPlano();
            }

            function verificarClickMision3(clickX, clickY) {
                if (puntoEncontradoM3) return;
                if (targetPointM3.x === clickX && targetPointM3.y === clickY) {
                    puntoEncontradoM3 = true;
                    mision3FeedbackEl.textContent = '¡Correcto! ¡Excelente ubicación!';
                    mision3FeedbackEl.style.color = 'green';
                    siguientePuntoBtn.classList.remove('hidden');
                    dibujarPunto(clickX, clickY, '#4f46e5', 7);
                } else {
                    mision3FeedbackEl.textContent = '¡Casi! Intenta de nuevo.';
                    mision3FeedbackEl.style.color = 'red';
                    // Dibuja una X temporal en el lugar incorrecto
                    dibujarPlano();
                    planoCtx.font = 'bold 24px Inter';
                    planoCtx.fillStyle = 'red';
                    planoCtx.fillText('X', toCanvasX(clickX), toCanvasY(clickY));
                    setTimeout(() => {
                        if (!puntoEncontradoM3) {
                           dibujarPlano();
                           mision3FeedbackEl.textContent = '';
                        }
                    }, 1000);
                }
            }
            
            siguientePuntoBtn.addEventListener('click', iniciarMision3);

            // --- Evento de clic principal del Canvas ---
            planoCanvas.addEventListener('click', (e) => {
                const rect = planoCanvas.getBoundingClientRect();
                const clickX = fromCanvasX(e.clientX - rect.left);
                const clickY = fromCanvasY(e.clientY - rect.top);

                if (modoPlano === 'mision3') {
                    verificarClickMision3(clickX, clickY);
                }
            });

            // Redibujar en resize
            window.addEventListener('resize', () => {
                if (!rectaView.classList.contains('hidden')) {
                    initRectaNumerica();
                }
                if (!planoView.classList.contains('hidden')) {
                    initPlanoCartesiano();
                    if (modoPlano === 'mision1') {
                        actualizarUIMision1();
                    } else if (modoPlano === 'mision2') {
                        dibujarPlano();
                        puntosMision2.forEach(p => dibujarPunto(p.x, p.y, '#0891b2'));
                    } else if (modoPlano === 'mision3') {
                        dibujarPlano();
                        if (puntoEncontradoM3) {
                            dibujarPunto(targetPointM3.x, targetPointM3.y, '#4f46e5', 7);
                        }
                    }
                }
            });
        });