document.addEventListener('DOMContentLoaded', function() {
    const hoje = new Date();
    const sabado = new Date(hoje);
    sabado.setDate(hoje.getDate() + (6 - hoje.getDay()) % 7);
    sabado.setHours(20, 0, 0, 0);
    
    // Contagem regressiva
    function atualizarContagemRegressiva() {
        const agora = new Date();
        const diferenca = sabado - agora;
        
        const segundos = Math.floor(diferenca / 1000);
        const minutos = Math.floor(segundos / 60);
        const horas = Math.floor(minutos / 60);
        const dias = Math.floor(horas / 24);
        
        document.getElementById('dias').textContent = dias.toString().padStart(2, '0');
        document.getElementById('horas').textContent = (horas % 24).toString().padStart(2, '0');
        document.getElementById('minutos').textContent = (minutos % 60).toString().padStart(2, '0');
        document.getElementById('segundos').textContent = (segundos % 60).toString().padStart(2, '0');
        
        // Efeito de pulso quando faltar pouco tempo
        if (dias === 2) {
            document.getElementById('contagemRegressiva').classList.add('pulse-grande');
        }
    }
    
    setInterval(atualizarContagemRegressiva, 1000);
    atualizarContagemRegressiva();
    
    // Toca a musica Make Sway, Make a party......
    const musica = document.getElementById('musicaFesta');
    const botaoMusica = document.getElementById('botaoMusica');
    let musicaTocando = false;
    
    botaoMusica.addEventListener('click', function() {
        if (musicaTocando) {
            musica.pause();
            botaoMusica.classList.remove('bg-green-500');
            botaoMusica.classList.add('bg-pink-600');
        } else {
            musica.play();
            botaoMusica.classList.remove('bg-pink-600');
            botaoMusica.classList.add('bg-green-500');
            criarConfetes();
        }
        musicaTocando = !musicaTocando;
    });
    
    // Desce os confetes
    function criarConfetes() {
        const cores = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
            confetti.style.opacity = '1';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(confetti);
            
            const animacao = confetti.animate([
                { top: '-10px', transform: 'rotate(0deg)' },
                { top: '100vh', transform: 'rotate(360deg)' }
            ], {
                duration: Math.random() * 3000 + 2000,
                delay: Math.random() * 1000,
                easing: 'cubic-bezier(0.1, 0.8, 0.9, 1)'
            });
            
            animacao.onfinish = () => confetti.remove();
        }
    }
    
    //Add aquele efeito de teclado sendo escrito... (FELIZ ANIVERSÁRIO PORTO!) 
    const titulo = document.querySelector('h1');
    const textoOriginal = titulo.textContent;
    titulo.textContent = '';
    
    let i = 0;
    const digitar = setInterval(() => {
        titulo.textContent += textoOriginal.charAt(i);
        i++;
        if (i > textoOriginal.length) {
            clearInterval(digitar);
        }
    }, 100);
});