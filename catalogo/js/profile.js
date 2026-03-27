/**
 * Script para exibir dados do perfil ativo armazenados no localStorage
 * Lê os dados do perfil selecionado no index.html e atualiza a navbar
 */

// Função para carregar e exibir dados do perfil ativo
const loadActiveProfile = () => {
    // Recupera os dados do perfil armazenados no localStorage
    const activeProfileData = localStorage.getItem('activeProfile');
    
    // Se houver dados armazenados, faz o parse do JSON
    if (activeProfileData) {
        const profile = JSON.parse(activeProfileData);
        
        // Atualiza o nome do perfil na navbar
        const profileNameElement = document.getElementById('profile-name');
        if (profileNameElement) {
            profileNameElement.textContent = profile.name;
        }
        
        // Atualiza a imagem do perfil na navbar
        const profileImageElement = document.getElementById('profile-image');
        if (profileImageElement) {
            profileImageElement.src = profile.image;
            profileImageElement.alt = `Perfil de ${profile.name}`;
        }
        
        console.log('Perfil carregado:', profile);
    } else {
        // Se não houver dados, mantém os valores padrão
        console.log('Nenhum perfil ativo encontrado no localStorage');
    }
};

// Carrega o perfil quando a página é carregada
document.addEventListener('DOMContentLoaded', loadActiveProfile);
