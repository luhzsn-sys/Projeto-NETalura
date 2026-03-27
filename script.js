const toggleButton = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const pageTitle = document.querySelector('h1');

// Função para alternar o tema (escuro/claro)
const setTheme = (theme) => {
    if (theme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.textContent = '☀️'; // ícone do sol para modo claro
        pageTitle.textContent = 'Quem está assistindo?';
        localStorage.setItem('netflix-theme', 'light');
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.textContent = '🌙'; // ícone da lua para modo escuro
        pageTitle.textContent = 'Quem está assistindo?';
        localStorage.setItem('netflix-theme', 'dark');
    }
};

// Event listener para o botão de alternância de tema
toggleButton.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    setTheme(nextTheme);
});

// Carrega o tema salvo ou utiliza o padrão (dark)
const savedTheme = localStorage.getItem('netflix-theme') || 'dark';
setTheme(savedTheme);

// Funcionalidade para armazenar dados do perfil ativo no localStorage
const profileLinks = document.querySelectorAll('.profile a');

profileLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        // Encontra o container do perfil (figura)
        const figure = link.querySelector('figure');
        
        // Extrai o nome do perfil (do figcaption)
        const profileName = figure.querySelector('figcaption').textContent;
        
        // Extrai a URL da imagem do perfil
        const profileImage = figure.querySelector('img').src;
        
        // Armazena no localStorage para uso na página de catálogo
        localStorage.setItem('activeProfile', JSON.stringify({
            name: profileName,
            image: profileImage,
            savedAt: new Date().toISOString()
        }));
        
        console.log('Perfil armazenado:', { name: profileName, image: profileImage });
    });
});