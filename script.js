const state = {
    theme: "light",
    selectedId: "p1",
    profiles: [],
    myFollowingCount: 150 // O "seguindo" global da Jéssica
};

const seedProfiles = [
    {
        id: "p1",
        name: "Jessica Rodrigues",
        role: "Mestra em Eng. Elétrica e de Computação • Professora EBTT",
        bio: "Atuação em pesquisa aplicada, docência e projetos acadêmicos com foco em sistemas e engenharia.",
        location: "Sobral, CE",
        skillsLine: "C++ | Pesquisa | Sistemas",
        accent: "purple",
        avatarUrl: "https://media.licdn.com/dms/image/v2/C4E03AQG2rDWNnH_Sig/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1543974687081?e=1771459200&v=beta&t=i-Ck3Lw1i5g2dRGCyFWTAjNcuDKEESmj9GJMqowlNo4",
        workAddress: "Instituto Federal (IFCE)",
        achievementText: "Ministrando Programação Web II",
        isFollowing: false
    },
    {
        id: "p2",
        name: "Gabriely Morais",
        role: "Desenvolvimento Frontend",
        bio: "Criação de interfaces responsivas com foco em performance e UX moderna.",
        location: "Boa Viagem, CE",
        skillsLine: "Node.js | Angular | TypeScript",
        accent: "green",
        avatarUrl: "https://media.licdn.com/dms/image/v2/D4D35AQHHMz0Pgdt_xA/profile-framedphoto-shrink_800_800/B4DZrlsmeSG8Ag-/0/1764790266078?e=1770318000&v=beta&t=FmMKFL0uVjP-ofp9jw44XqORuD1CulrC7CKOB3iFNY4",
        workAddress: "Estúdio de Software",
        achievementText: "Publicou novo portfólio.",
        isFollowing: false
    },
    {
        id: "p3",
        name: "Renato William",
        role: "Doutor em Informática aplicada",
        bio: "Interesses em ciência de dados e engenharia de software aplicada.",
        location: "Fortaleza, CE",
        skillsLine: "Pesquisa | IA | Sistemas",
        accent: "purple",
        avatarUrl: "https://media.licdn.com/dms/image/v2/D4D03AQGIUV7NJbhu7Q/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1661424653212?e=1771459200&v=beta&t=0biDLjGKh9oXvaTX74XIlQN1MLKcYWWJJd2PJnf68ZA",
        workAddress: "Depto de Informática",
        achievementText: "Aprovou artigo científico.",
        isFollowing: false
    },
    {
        id: "p4",
        name: "Kaella Salles",
        role: "Backend Developer • CodeLeap",
        bio: "Implementação de APIs robustas e integrações com bancos de dados.",
        location: "Boa Viagem, CE",
        skillsLine: "PostgreSQL | Django REST | NestJS",
        accent: "blue",
        avatarUrl: "https://media.licdn.com/dms/image/v2/D4E03AQHIQ75bGx3f_g/profile-displayphoto-crop_800_800/B4EZvnaf29HIAI-/0/1769114042439?e=1771459200&v=beta&t=WIAQbecqGiC46k-t7vfxNW1I3rOEI8Bxj4vZ203MPuk",
        workAddress: "CodeLeap",
        achievementText: "Migração de base concluída.",
        isFollowing: false
    },
    {
        id: "p5",
        name: "Ivan Magalhães",
        role: "Product Designer • Full Stack",
        bio: "Focado em soluções escaláveis e arquitetura limpa.",
        location: "Boa Viagem, CE",
        skillsLine: "Figma | Framer | UI/UX",
        accent: "green",
        avatarUrl: "https://media.licdn.com/dms/image/v2/D4D35AQH2V5nY-M817A/profile-framedphoto-shrink_400_400/B4DZs3n097KwAg-/0/1766164746382?e=1770321600&v=beta&t=MfEDvTlVadJt_-_cXYOocy4AWEOxp9YC0nNl6dZCEvM",
        workAddress: "Sistemas Corporativos",
        achievementText: "Integração de pagamentos.",
        isFollowing: false
    }
];

function accentToCssVar(accent) {
    const map = { green: "var(--accent-green)", blue: "var(--accent-blue)", purple: "var(--accent-purple)" };
    return map[accent] || map.purple;
}

function renderGrid() {
    const grid = document.getElementById("profilesGrid");
    grid.innerHTML = "";
    state.profiles.forEach(p => {
        const card = document.createElement("div");
        card.className = `profileCard ${p.id === state.selectedId ? 'is-active' : ''}`;
        
        const followBtn = p.id === "p1" ? "" : 
            `<button class="followBtn ${p.isFollowing ? 'is-following' : ''}" onclick="handleFollow(event, '${p.id}')">
                ${p.isFollowing ? 'Unfollow' : 'Follow +'}
            </button>`;

        card.innerHTML = `
            <div class="cardStroke" style="background: ${accentToCssVar(p.accent)}">
                <div class="cardInner">
                    <img src="${p.avatarUrl}" class="cardImg">
                    <div class="cardOverlay">
                        <div class="cardName">${p.name}</div>
                        <div class="cardRole">${p.role.split('•')[0]}</div>
                        <div class="cardSkills">${p.skillsLine}</div>
                    </div>
                    ${followBtn}
                </div>
            </div>`;
        card.onclick = () => selectProfile(p.id);
        grid.appendChild(card);
    });
}

function renderSidebar() {
    const p = state.profiles.find(x => x.id === state.selectedId);
    if (!p) return;

    document.getElementById("sidebarAvatar").src = p.avatarUrl;
    document.getElementById("sidebarName").innerText = p.name;
    
    // Se for o perfil da Jéssica, mostra o contador global "seguindo"
    const followingShow = (p.id === "p1") ? state.myFollowingCount : p.following;
    document.getElementById("sidebarCounts").innerText = `${p.followers} seguidores • ${followingShow} seguindo`;
    
    document.getElementById("sidebarRole").innerText = p.role;
    document.getElementById("sidebarBio").innerText = p.bio;
    document.getElementById("sidebarLocation").innerText = p.location;
    document.getElementById("sidebarWorkAddress").innerText = p.workAddress;
    document.getElementById("sidebarAchievementText").innerText = p.achievementText;
    document.getElementById("avatarWrap").style.borderColor = accentToCssVar(p.accent);
}

function selectProfile(id) {
    state.selectedId = id;
    renderGrid();
    renderSidebar();
}

// CORREÇÃO DOS CONTADORES: Atualiza ambos simultaneamente
function handleFollow(event, id) {
    event.stopPropagation();
    const p = state.profiles.find(x => x.id === id);
    if (!p) return;

    p.isFollowing = !p.isFollowing;
    p.followers += p.isFollowing ? 1 : -1;
    state.myFollowingCount += p.isFollowing ? 1 : -1;

    renderGrid();
    renderSidebar();
}

// CORREÇÃO DO TEMA
document.getElementById("themeToggleBtn").onclick = () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
};

// CORREÇÃO DAS CORES
document.querySelectorAll(".dot").forEach(dot => {
    dot.onclick = () => {
        const p = state.profiles.find(x => x.id === state.selectedId);
        if (p) {
            p.accent = dot.dataset.accent;
            renderGrid();
            renderSidebar();
        }
    };
});

function init() {
    // Inicializa com números aleatórios
    state.profiles = seedProfiles.map(p => ({
        ...p,
        followers: Math.floor(Math.random() * 800) + 100,
        following: Math.floor(Math.random() * 200) + 50
    }));
    renderGrid();
    renderSidebar();
}

init();