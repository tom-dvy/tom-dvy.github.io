window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement({
        pageLanguage: 'fr',
        includedLanguages: 'en',
        autoDisplay: false
    }, 'google_translate_element');
};

document.addEventListener('DOMContentLoaded', function () {

    // --- TRADUCTION AUTOMATIQUE ---
    const languageToggle = document.getElementById('language-toggle');
    if (languageToggle) {
        const isEnglish = document.cookie.includes('googtrans=/fr/en');
        languageToggle.textContent = isEnglish ? 'FR' : 'EN';
        languageToggle.setAttribute('aria-label', isEnglish ? 'Passer en français' : 'Switch to English');

        const cvLink = document.querySelector('#CV .download-btn');
        if (cvLink) {
            cvLink.href = isEnglish ? 'link/DAVY_Tom_ENG_CV.pdf' : 'link/DAVY_Tom_CV.pdf';
        }

        languageToggle.addEventListener('click', () => {
            const switchToEnglish = languageToggle.textContent === 'EN';
            if (switchToEnglish) {
                document.cookie = 'googtrans=/fr/en; path=/';
            } else {
                document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
            }
            window.location.reload();
        });
    }

    // --- EFFET D'APPARITION AU SCROLL ---
    const revealElements = document.querySelectorAll('section[id], .competence-card, .parcours-item, .projet-item, .moodboard-item');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.01,
            rootMargin: '0px 0px -30px 0px'
        });

        revealElements.forEach(element => {
            element.classList.add('reveal');
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => element.classList.add('visible'));
    }

    // --- GESTION DES TRANSITIONS DE PAGE ---
    // Sélectionne l'élément <body> de la page pour lui appliquer des animations.
    const body = document.body;
    const transitionOverlay = document.createElement('div');
    const loader = document.createElement('div');
    transitionOverlay.className = 'page-transition-overlay';
    loader.className = 'loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-label', 'Chargement');
    transitionOverlay.append(loader);
    document.documentElement.append(transitionOverlay);

    // ANIMATION D'ENTRÉE : faire apparaître la page
    window.addEventListener('load', () => {
        setTimeout(() => {
            body.classList.add('is-visible');
            transitionOverlay.classList.add('is-hidden');
        }, 50);
    });

    // ANIMATION DE SORTIE : faire disparaître la page
    // Sélectionne tous les liens (balises <a>) de la page.
    const allLinks = document.querySelectorAll('a');

    // Parcourt chaque lien trouvé pour lui ajouter un gestionnaire d'événement au clic.
    allLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Récupère la destination (l'attribut href) du lien cliqué.
            const href = this.getAttribute('href');
            // Vérifie si le lien est local vers une autre page du site.
            const isLocalLink = href && (href.startsWith('../html/') || href.endsWith('.html'));
            // Vérifie si le lien doit s'ouvrir dans un nouvel onglet.
            const isTargetBlank = this.getAttribute('target') === '_blank';
            // Vérifie si le lien est interne à la page actuelle.
            const isHashLink = href && href.startsWith('#');
            // Vérifie si le lien est un lien de téléchargement.
            const isDownloadLink = this.hasAttribute('download');

            if (isLocalLink && !isTargetBlank && !isHashLink && !isDownloadLink) {
                e.preventDefault();

                // On ajoute la classe qui déclenche l'animation de sortie (fade out et déplacement vers le haut).
                transitionOverlay.classList.remove('is-hidden');
                body.classList.add('is-leaving');

                // On attend la fin de l'animation de sortie avant de réellement changer de page.
                setTimeout(() => {
                    // Redirige manuellement le navigateur vers la nouvelle page.
                    window.location.href = href;
                }, 500);
            }
        });
    });

    // --- Gestion du menu Hamburger pour mobile ---
    // Sélectionne le bouton du menu hamburger.
    const toggler = document.querySelector('.navbar-toggler');
    // Sélectionne le conteneur du menu de navigation.
    const menu = document.querySelector('.navbar .menu');

    // Vérifie que le bouton et le menu existent bien sur la page pour éviter les erreurs.
    if (toggler && menu) {
        // Ajoute un écouteur d'événement sur le clic du bouton.
        toggler.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }

    // --- Gestion du filtre du Portfolio (version simple, potentiellement pour une autre page ou une ancienne version) ---
    // Sélectionne le conteneur des boutons de filtre.
    const filterContainer = document.querySelector('.conteneur-btn');
    if (filterContainer) {
        // Sélectionne tous les boutons de filtre à l'intérieur.
        const filterButtons = filterContainer.querySelectorAll('.bouton');
        // Sélectionne tous les éléments de projet à filtrer.
        const projectItems = document.querySelectorAll('.projet-item');

        // Pour chaque bouton de filtre
        filterButtons.forEach(button => {
            // ...ajoute un écouteur d'événement au clic.
            button.addEventListener('click', () => {
                // Retire la classe 'active' de tous les boutons pour réinitialiser leur style.
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Ajoute la classe 'active' uniquement au bouton qui vient d'être cliqué.
                button.classList.add('active');

                // Récupère la valeur du filtre depuis l'attribut 'data-filter' du bouton cliqué.
                const filter = button.dataset.filter;

                // Parcourt chaque élément de projet.
                projectItems.forEach(item => {
                    // Si le filtre est 'all' ou si la catégorie de l'élément correspond au filtre...
                    if (filter === 'all' || item.dataset.category === filter) {
                        // ...on s'assure qu'il est visible en retirant la classe 'hidden'.
                        item.classList.remove('hidden');
                    } else {
                        // ...sinon, on le masque en ajoutant la classe 'hidden'.
                        item.classList.add('hidden');
                    }
                });
            });
        });
    }

    // GESTION DE LA FERMETURE DES POP-UPS (overlays)
    // Sélectionne tous les overlays (fenêtres pop-up) de la page.
    const overlays = document.querySelectorAll('.overlay');
    // Si des overlays sont trouvés...
    if (overlays.length > 0) {
        // ...parcourt chacun d'eux.
        overlays.forEach(overlay => {
            // Trouve le bouton de fermeture (la croix) à l'intérieur de l'overlay.
            const closeButton = overlay.querySelector('.close');
            // Si un bouton de fermeture existe...
            if (closeButton) {
                // ...lui ajoute un écouteur de clic.
                closeButton.addEventListener('click', e => {
                    // Empêche le comportement par défaut (si c'est un lien).
                    e.preventDefault();
                    // Modifie le hash de l'URL pour fermer le pop-up (basé sur le sélecteur CSS :target).
                    window.location.hash = '#!';
                });
            }
            // Ajoute un écouteur de clic sur le fond de l'overlay.
            overlay.addEventListener('click', e => {
                // Si l'élément cliqué est bien le fond de l'overlay lui-même (et non son contenu)...
                if (e.target === overlay) {
                    // ...ferme le pop-up.
                    window.location.hash = '#!';
                }
            });
        });

        // Ajoute un écouteur d'événement global pour les touches du clavier.
        window.addEventListener('keydown', e => {
            // Si la touche pressée est "Echap" ET qu'un pop-up est actuellement ouvert (son hash commence par #overlay)...
            if (e.key === 'Escape' && window.location.hash.startsWith('#overlay')) {
                // ...ferme le pop-up.
                window.location.hash = '#!';
            }
        });
    }

    // --- GESTION DU MODE SOMBRE ---
    // Définit la fonction qui initialise la logique du mode sombre.
    function initThemeToggle() {
        // Sélectionne le bouton de changement de thème.
        const themeToggle = document.getElementById('theme-toggle');
        // Stocke le code HTML pour l'icône soleil.
        const sunIcon = '<i class="fas fa-sun"></i>';
        // Stocke le code HTML pour l'icône lune.
        const moonIcon = '<i class="fas fa-moon"></i>';

        // Au chargement de la page, vérifie si un thème a été sauvegardé dans le stockage local du navigateur.
        if (localStorage.getItem('theme') === 'dark') {
            // Si le thème 'dark' est sauvegardé, applique la classe 'dark-mode' au corps de la page.
            document.body.classList.add('dark-mode');
            // Met à jour l'icône du bouton pour afficher le soleil (passer en mode clair).
            themeToggle.innerHTML = sunIcon;
        }

        // Ajoute un écouteur de clic sur le bouton de thème.
        themeToggle.addEventListener('click', () => {
            // Alterne la classe 'dark-mode' sur le corps de la page.
            document.body.classList.toggle('dark-mode');

            // Si le mode sombre est maintenant activé...
            if (document.body.classList.contains('dark-mode')) {
                // ...affiche l'icône du soleil.
                themeToggle.innerHTML = sunIcon;
                // ...et sauvegarde ce choix dans le stockage local.
                localStorage.setItem('theme', 'dark');
            } else {
                // Sinon (le mode clair est activé)...
                // ...affiche l'icône de la lune.
                themeToggle.innerHTML = moonIcon;
                // ...et sauvegarde ce choix.
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // Appelle la fonction d'initialisation du mode sombre.
    initThemeToggle();

    // --- DONNÉES DES PROJETS ---
    // Définit un tableau d'objets contenant les informations de chaque projet du portfolio, et un tableau "media" pour les images/vidéos du popup.
    const mesProjets = [
        {
            category: "jeux",
            title: "Alone In The Dark",
            genre: "Survival FPS",
            subtitle: "Game Programming",
            description: "Création d'un jeu de survie spatial sur Unreal Engine 5",
            image: "img/AloneInTheDark/environement.png",
            media: [
                { type: 'image', src: 'img/AloneInTheDark/environement.png' },
                { type: 'image', src: 'img/AloneInTheDark/demogorgonVP.png' },
                { type: 'youtube', id: 'bzPP-RopBtA' },
                { type: 'image', src: 'img/AloneInTheDark/MainMenuScreen.png' },
                { type: 'image', src: 'img/AloneInTheDark/Moodboard.png' },
            ],
            details: {
                role: "Game Programmer, Level Designer",
                tools: "Unreal Engine 5"
            }
        },
        {
            category: "jeux",
            title: "Hyrome Fighter",
            subtitle: "Jeu de Combat 2D",
            description: "Projet de fin de BTS. Un jeu de combat 2D développé avec Scratch",
            image: "img/HyromeFighter.PNG",
            media: [
                { type: 'image', src: 'img/HyromeFighter.PNG' }
            ],
            details: {
                role: "Développeur Gameplay",
                tools: "Scratch"
            }
        },
        {
            category: "3d",
            title: "Lego FC Barcelone",
            subtitle: "Modélisation 3D",
            description: "Création d'un personnage LEGO sur Blender lors d'un workshop à l'IIM",
            image: "img/DAVY_Tom_LegoFCB.png",
            media: [
                { type: 'image', src: 'img/DAVY_Tom_LegoFCB.png' }
            ],
            details: {
                role: "Modélisateur 3D, Texturing",
                tools: "Blender"
            }
        },
        {
            category: "jeux",
            title: "ComeBack: Muerte Cosmica",
            subtitle: "Plateformer 2D",
            description: "Création d'un plateformer shooter 2D, se déroulant dans l'espace",
            image: "img/ComebackMuerteCosmica/Comeback Muerte Cosmica Screen.png",
            media: [
                { type: 'image', src: 'img/ComebackMuerteCosmica/Comeback Muerte Cosmica Screen.png' },
                { type: 'youtube', id: 'bgNE4efDX2c' }
            ],
            details: {
                role: "Développeur Gameplay, Level Designer",
                tools: "Unity"
            }
        },
        {
            category: "app",
            title: "Dashboard Énergie",
            subtitle: "Data visualisation",
            description: "Interface pour la visualisation de données de consommation énergétique",
            image: "img/ConsoEnergie.PNG",
            media: [
                { type: 'image', src: 'img/ConsoEnergie.PNG' }
            ],
            details: {
                role: "Développeur Front-End",
                tools: "HTML, CSS, Chart.js"
            }
        },
        {
            category: "app",
            title: "Grainothèque Connectée",
            subtitle: "Site Web",
            description: "IHM de gestion d'une grainothèque connectée avec consultation du stock et fiches de graines.",
            image: "img/ihm_accueil.png",
            media: [
                { type: 'image', src: 'img/ihm_accueil.png' },
                { type: 'image', src: 'img/DiagrammeClasseGrainotheque.png' },
                { type: 'image', src: 'img/IHMstockGrainotheque.png' },
                { type: 'image', src: 'img/PopUpGrainotheque.png' },
                { type: 'image', src: 'img/SCenarioUtilisationGrainotheque.png' }
            ],
            details: {
                role: "Développeur Front-End et Back-End",
                tools: "HTML, CSS, Javascript, Nodejs"
            }
        },
        {
            category: "app",
            title: "Pokédex",
            genre: "Application Pokédex",
            subtitle: "Application",
            description: "Conception d'une application Pokédex fonctionnelle et accessible",
            image: "img/pokedex.png",
            media: [
                { type: 'image', src: 'img/pokedex.png' },
                { type: 'youtube', id: 'K-iOldXLxo8' }

            ],
            details: {
                role: "Développeur Front-End et Back-End",
                tools: "HTML, CSS, Javascript, PokeAPI"
            }
        },
        {
            category: "3d",
            title: "Vegeta 3D",
            subtitle: "Modélisation 3D",
            description: "Création d'un personnage 3D de Vegeta sur Blender",
            image: "img/3D/Vegeta_Screen.png",
            media: [
                { type: 'image', src: 'img/3D/Vegeta_Screen.png' },
                { type: 'youtube', id: 'C-_C0MowHJc' }
            ],
            details: {
                role: "Modélisateur 3D",
                tools: "Blender"
            }
        },
        {
            category: "3d",
            title: "Texturing d'appartement",
            subtitle: "Modélisation 3D",
            description: "Décoration d'un appartement 3D",
            image: "img/3D/Appartement_DAVY_Tom.png",
            media: [
                { type: 'image', src: 'img/3D/Appartement_DAVY_Tom.png' },
            ],
            details: {
                role: "Modélisateur 3D",
                tools: "Blender"
            }
        },
        {
            category: "en_cours",
            title: "Prototype de jeu type Assassin's Creed",
            subtitle: "Prototypage de jeu",
            description: "Prototype d'un jeu de type Assassin's Creed",
            image: "img/AC/AC_Screen.png",
            media: [
                { type: 'youtube', id: '3WfGcFnUn7Y' }
            ],
            details: {
                role: "Développeur Gameplay, Level Designer",
                tools: "Unreal Engine 5.6"
            }
        },
        {
            category: "app",
            title: "Lecteur de musique",
            subtitle: "Application",
            description: "Prototype d'un lecteur de musique",
            image: "img/Audino/AudinoScreen.png",
            media: [
                { type: 'youtube', id: 'SAhzcfc2Dc8' }
            ],
            details: {
                role: "Développeur Full Stack",
                tools: "VS Code, Nodejs"
            }
        },
        {
            category: "jeux",
            title: "Dungeon Squire",
            subtitle: "Game Jam",
            description: "Un écuyer accompagne le héros en gérant son équipement, ses soins et son inventaire",
            image: "img/DungeonSquire/DungeonSquireScreen.png",
            media: [
                { type: 'image', src: 'img/DungeonSquire/DungeonSquireScreen.png' },
                { type: 'image', src: 'img/DungeonSquire/DungeonSquireScreen2.png' },
                { type: 'youtube', id: 'Ok4spj6ADHs' }
            ],
            details: {
                role: "Game Designer, Développeur Gameplay",
                tools: "Unity"
            }
        },
        {
            category: "jeux",
            title: "Guimi Peanuts",
            subtitle: "Intégration UI sur Unity",
            description: "Reproduction d'une interface et de ses transitions à partir d'assets fournis",
            image: "img/GuimiPeanuts/gpscreen.png",
            media: [
                { type: 'image', src: 'img/GuimiPeanuts/gpscreen.png' },
                { type: 'image', src: 'img/GuimiPeanuts/gpscreen2.png' },
                { type: 'youtube', id: 'vuT9Fk8ijX4' }
            ],
            details: {
                role: "Développeur UI",
                tools: "Unity"
            }
        },
        {
            category: "jeux",
            title: "Shovel Oven",
            genre: "Jeu compétitif en versus",
            subtitle: "Jeu compétitif en versus",
            description: "Préparez vos pizzas à la bonne température et battez votre adversaire en trois minutes",
            image: "img/ShovelOven/ShovelOvenScreen1.png",
            media: [
                { type: 'image', src: 'img/ShovelOven/ShovelOvenScreen1.png' },
                { type: 'image', src: 'img/ShovelOven/ShovelOvenScreen2.png' }
            ],
            details: {
                role: "Développeur Gameplay",
                tools: "Unity"
            }
        },
        {
            category: "jeux",
            title: "Salomon",
            subtitle: "Visual novel narratif",
            description: "Visual novel en équipe de quatre, alternant dialogues, enquête et procès",
            image: "img/Salomon/PageSteamShop.png",
            media: [
                { type: 'youtube', id: 'H3zczMm_-w0' },
                { type: 'image', src: 'img/Salomon/PageSteamShop.png' },
                { type: 'image', src: 'img/Salomon/EnquetePhase.jpg' },
                { type: 'image', src: 'img/Salomon/DialogPhase.jpg' },
                { type: 'image', src: 'img/Salomon/ProcesPhase.jpg' },
                { type: 'youtube', id: 'hMF0qWqrzJo' }
            ],
            details: {
                role: "Lead Développeur, Développeur Gameplay",
                tools: "Unity"
            }
        },
        {
            category: "jeux",
            title: "Puissance 4",
            subtitle: "Workshop Vibecoding",
            description: "Jeu de Puissance 4 en HTML, CSS et JavaScript avec modes IA, deux joueurs et Tetris",
            image: "img/Puissance4/Puissance4_mainPics.png",
            media: [
                { type: 'image', src: 'img/Puissance4/Puissance4_mainPics.png' },
                { type: 'image', src: 'img/Puissance4/Puissance4_SecondPics.png' },
                { type: 'youtube', id: '2exLNHEqYQo' }
            ],
            details: {
                role: "Développeur Front-End",
                tools: "HTML, CSS, JavaScript"
            }
        },
        {
            category: "jeux",
            title: "Echoes Of Sahara",
            subtitle: "Jeu de course mobile",
            description: "Jeu de course compétitif sur mobile avec circuits procéduraux, items et système de ghost",
            image: "img/EchoesOfSahara/course.png",
            media: [
                { type: 'image', src: 'img/EchoesOfSahara/course.png' },
                { type: 'image', src: 'img/EchoesOfSahara/menu.png' },
                { type: 'image', src: 'img/EchoesOfSahara/friends.png' },
                { type: 'image', src: 'img/EchoesOfSahara/accessibilité.png' },
                { type: 'image', src: 'img/EchoesOfSahara/splashscreen.png' },
                { type: 'youtube', id: 'IvhJrZUZUf8' }
            ],
            details: {
                role: "Développeur Gameplay, UI et Mobile",
                tools: "Unity, LitMotion"
            }
        },
        {
            category: "jeux",
            title: "DiskGame",
            subtitle: "Puzzle game FPS",
            description: "Puzzle game à la première personne sur Unreal Engine 5, basé sur des disques aux effets différents",
            image: "img/DiskGame/MainMenuScreen.png",
            media: [
                { type: 'image', src: 'img/DiskGame/MainMenuScreen.png' },
                { type: 'image', src: 'img/DiskGame/DiskWheelUI.png' },
                { type: 'image', src: 'img/DiskGame/SettingsUI.png' },
                { type: 'image', src: 'img/DiskGame/ConventionNommageScreen.png' },
                { type: 'image', src: 'img/DiskGame/Discord_Screen.png' },
                { type: 'youtube', id: 'ilSlq3P8akM' },
                { type: 'youtube', id: '4dQqXug8K3s' },
                { type: 'youtube', id: 'NbwtrFyakvg' }
            ],
            details: {
                role: "Développeur Gameplay, Développeur UI",
                tools: "Unreal Engine 5"
            }
        },
        {
            category: "jeux",
            title: "Cursed Wedding",
            subtitle: "Game Jam",
            description: "FPS survival réalisé en équipe de trois lors d'une Game Jam sur le thème de l'union",
            image: "img/CursedWedding/Logo.png",
            media: [
                { type: 'image', src: 'img/CursedWedding/CW_Screen.png' },
                { type: 'image', src: 'img/CursedWedding/CW_Screen2.png' },
                { type: 'image', src: 'img/CursedWedding/CW_Screen3.png' }
            ],
            details: {
                role: "Développeur Gameplay et UI",
                tools: "Unity"
            }
        },
        {
            category: "jeux",
            title: "Underground - Unreal Week",
            subtitle: "Jeu de course multijoueur local",
            description: "Piégez votre adversaire dans une course inspirée de Tron, jouable à deux en local",
            image: "img/UndergroundUnrealWeek/Screen.png",
            media: [
                { type: 'image', src: 'img/UndergroundUnrealWeek/Screen.png' },
                { type: 'image', src: 'img/UndergroundUnrealWeek/GestionPointTrainée.png' },
                { type: 'youtube', id: 'uR84gc4obYA' }
            ],
            details: {
                role: "Programmeur gameplay, équipe de 2",
                tools: "Unreal Engine"
            }
        },
        {
            category: "jeux",
            title: "Audience virtuelle réactive",
            subtitle: "Prototype Unity",
            description: "Modèle d'une foule de PNJ réagissant collectivement au rythme musical et présentant des variations comportementales individuelles",
            media: [
                { type: 'youtube', id: '4eEnMX7tNew' }
            ],
            details: {
                role: "Développeur Gameplay",
                tools: "Unity"
            }
        }
    ];

    // --- GESTION DU PORTFOLIO (CARROUSEL, GRILLE ET FILTRES) ---
    // Définit la fonction principale pour initialiser le portfolio.
    function initPortfolio() {
        // Sélectionne le conteneur du carrousel.
        const container = document.getElementById('carousel-container');
        // Si le conteneur n'est pas trouvé (on n'est pas sur la page du portfolio), on arrête la fonction.
        if (!container) return;

        const projectOrder = [
            "Alone In The Dark",
            "Shovel Oven",
            "Projet Narratif",
            "Salomon",
            "Guimi Peanuts",
            "DiskGame",
            "Underground - Unreal Week",
            "Dungeon Squire",
            "Cursed Wedding",
            "ComeBack: Muerte Cosmica",
            "Echoes Of Sahara",
            "Puissance 4",
            "Hyrome Fighter",
            "Pokédex",
            "Grainothèque Connectée",
            "Lecteur de musique",
            "Dashboard Énergie",
            "Lego FC Barcelone",
            "Texturing d'appartement",
            "Vegeta 3D",
            "Audience virtuelle réactive"
        ];

        const orderProjects = projects => projectOrder
            .map(title => projects.find(project => project.title === title))
            .filter(Boolean);

        const projectsForFilter = filter => {
            if (filter === 'en_cours') {
                return mesProjets.filter(project => project.category === 'en_cours');
            }

            const availableProjects = filter === 'all'
                ? mesProjets.filter(project => project.category !== 'en_cours')
                : mesProjets.filter(project => project.category === filter);

            return orderProjects(availableProjects);
        };

        const featuredProjectTitles = ["Alone In The Dark", "Shovel Oven", "Pokédex"];
        const featuredProjects = featuredProjectTitles.map(title => {
            const project = mesProjets.find(item => item.title === title);
            if (!project) {
                throw new Error(`Projet en vedette introuvable : ${title}`);
            }
            return project;
        });

        let currentFilter = 'featured';
        let currentProjects = projectsForFilter('all');
        let featuredCarouselIndex = 0;

        function createProjectCard(projet, featured = false) {
            const projectLink = document.createElement('a');
            const originalIndex = mesProjets.findIndex(item => item.title === projet.title);
            projectLink.className = 'project-card';
            projectLink.href = `#overlay${originalIndex + 1}`;
            projectLink.addEventListener('click', event => {
                event.preventDefault();
                const scrollTop = window.scrollY;
                const scrollLeft = window.scrollX;
                window.location.hash = projectLink.hash;
                window.requestAnimationFrame(() => {
                    window.scrollTo(scrollLeft, scrollTop);
                });
            });
            if (projet.image) {
                projectLink.style.backgroundImage = `url('${projet.image}')`;
            } else {
                projectLink.style.backgroundColor = '#172d55';
            }

            const projectDetails = featured
                ? `<h3 class="project-card-subtitle">${projet.details.tools}</h3>`
                : `<h3 class="project-card-subtitle">${projet.subtitle}</h3>
                    <p class="project-card-description">${projet.description}</p>`;
            const projectTitle = featured ? projet.genre : projet.title;

            projectLink.innerHTML = `
                <div class="project-card-content">
                    <h2 class="project-card-title">${projectTitle}</h2>
                    ${projectDetails}
                </div>`;

            return projectLink;
        }

        function renderFeaturedCarousel() {
            const carousel = document.createElement('div');
            carousel.className = 'featured-carousel';
            carousel.setAttribute('role', 'region');
            carousel.setAttribute('aria-label', 'Projets en vedette');

            const viewport = document.createElement('div');
            viewport.className = 'featured-carousel-viewport';

            const track = document.createElement('div');
            track.className = 'featured-carousel-track';
            const slides = featuredProjects.map((project, index) => {
                const slide = createProjectCard(project, true);
                slide.classList.add('featured-project-slide');
                slide.setAttribute('aria-roledescription', 'diapositive');
                slide.setAttribute('aria-label', `${project.title}, ${project.details.tools}, ${index + 1} sur ${featuredProjects.length}`);
                slide.setAttribute('aria-hidden', String(index !== featuredCarouselIndex));
                slide.tabIndex = index === featuredCarouselIndex ? 0 : -1;
                track.appendChild(slide);
                return slide;
            });
            viewport.appendChild(track);
            carousel.appendChild(viewport);

            const indicators = featuredProjects.map((project, index) => {
                const indicator = document.createElement('button');
                indicator.type = 'button';
                indicator.className = 'featured-carousel-indicator';
                indicator.setAttribute('aria-label', `Afficher ${project.title}`);
                indicator.setAttribute('aria-pressed', String(index === featuredCarouselIndex));
                indicator.addEventListener('click', () => setFeaturedCarouselIndex(index));
                return indicator;
            });

            function setFeaturedCarouselIndex(index) {
                featuredCarouselIndex = (index + featuredProjects.length) % featuredProjects.length;
                track.style.transform = `translateX(-${featuredCarouselIndex * 100}%)`;
                slides.forEach((slide, slideIndex) => {
                    const isActive = slideIndex === featuredCarouselIndex;
                    slide.setAttribute('aria-hidden', String(!isActive));
                    slide.tabIndex = isActive ? 0 : -1;
                    indicators[slideIndex].setAttribute('aria-pressed', String(isActive));
                });
            }

            const previousButton = document.createElement('button');
            previousButton.type = 'button';
            previousButton.className = 'featured-carousel-control featured-carousel-prev';
            previousButton.setAttribute('aria-label', 'Projet précédent');
            previousButton.innerHTML = '<i class="fas fa-chevron-left" aria-hidden="true"></i>';
            previousButton.addEventListener('click', () => setFeaturedCarouselIndex(featuredCarouselIndex - 1));

            const nextButton = document.createElement('button');
            nextButton.type = 'button';
            nextButton.className = 'featured-carousel-control featured-carousel-next';
            nextButton.setAttribute('aria-label', 'Projet suivant');
            nextButton.innerHTML = '<i class="fas fa-chevron-right" aria-hidden="true"></i>';
            nextButton.addEventListener('click', () => setFeaturedCarouselIndex(featuredCarouselIndex + 1));

            const indicatorGroup = document.createElement('div');
            indicatorGroup.className = 'featured-carousel-indicators';
            indicatorGroup.setAttribute('role', 'group');
            indicatorGroup.setAttribute('aria-label', 'Choisir un projet en vedette');
            indicators.forEach(indicator => indicatorGroup.appendChild(indicator));
            carousel.append(previousButton, nextButton, indicatorGroup);

            container.appendChild(carousel);
            setFeaturedCarouselIndex(featuredCarouselIndex);
        }

        // Fonction pour afficher les projets ou le carrousel en vedette.
        function renderProjects() {
            container.innerHTML = '';

            if (currentFilter === 'featured') {
                renderFeaturedCarousel();
                return;
            }

            if (currentProjects.length === 0) {
                container.innerHTML = '<p>Aucun projet dans cette catégorie.</p>';
                return;
            }

            // Crée un élément pour envelopper les blocs de projets.
            const projectsGrid = document.createElement('div');
            projectsGrid.className = 'projects-grid';

            // Parcourt la liste des projets filtrés pour créer un bloc pour chacun.
            currentProjects.forEach(projet => {
                projectsGrid.appendChild(createProjectCard(projet));
            });

            // Ajoute la grille au conteneur principal.
            container.appendChild(projectsGrid);
        }

        // Gestion des filtres intégrée à la grille.
        const filterButtons = document.querySelectorAll('.conteneur-btn .bouton');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Met à jour la classe 'active' sur les boutons.
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                currentFilter = button.dataset.filter;
                if (currentFilter !== 'featured') {
                    currentProjects = projectsForFilter(currentFilter);
                }
                renderProjects();
            });
        });

        // Premier appel pour afficher la grille au chargement de la page.
        renderProjects();
    }


    // --- FONCTIONS POUR CARROUSEL DANS LES POPUPS (Glide.js) ---
    const carouselInstances = new Map();

    function createGlideMarkup(media, overlayId) {
        let html = `<div class="glide" id="glide-${overlayId}"><div class="glide__track" data-glide-el="track"><ul class="glide__slides">`;
        media.forEach(item => {
            if (item.type === 'image') {
                html += `<li class="glide__slide"><img src="${item.src}" alt=""></li>`;
            } else if (item.type === 'video') {
                html += `<li class="glide__slide"><video controls src="${item.src}"></video></li>`;
            } else if (item.type === 'youtube') {
                // YouTube embeds must include enablejsapi=1 to permettre l'arrêt via postMessage
                const embedSrc = `https://www.youtube.com/embed/${item.id}?rel=0&modestbranding=1&enablejsapi=1`;
                const iframe = `<div class="youtube-wrapper"><iframe src="${embedSrc}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" loading="lazy" allowfullscreen></iframe></div>`;
                html += `<li class="glide__slide">${iframe}</li>`;
            } else if (item.type === 'iframe') {
                html += `<li class="glide__slide">${item.src}</li>`;
            }
        });
        html += `</ul></div><div class="glide__arrows" data-glide-el="controls"><button class="glide__arrow glide__arrow--left" data-glide-dir="<" aria-label="Image précédente"><i class="fas fa-chevron-left" aria-hidden="true"></i></button><button class="glide__arrow glide__arrow--right" data-glide-dir=">" aria-label="Image suivante"><i class="fas fa-chevron-right" aria-hidden="true"></i></button></div><div class="glide__bullets" data-glide-el="controls[nav]"></div></div>`;
        return html;
    }

    function mountCarouselForOverlay(overlay) {
        const container = overlay.querySelector('.media-carousel');
        if (!container) return;
        const idx = parseInt(container.dataset.projectIndex, 10);
        const project = mesProjets[idx];
        if (!project) return;
        if (!project.media || project.media.length === 0) {
            container.innerHTML = '<p>Aucun média disponible.</p>';
            return;
        }
        if (carouselInstances.has(overlay.id)) return; // déjà monté

        container.innerHTML = createGlideMarkup(project.media, overlay.id);
        const glideEl = container.querySelector('.glide');
        if (glideEl && window.Glide) {
            const glide = new Glide(`#${glideEl.id}`, { type: 'carousel', startAt: 0, perView: 1, gap: 10 });
            // Lors du changement de slide, on met en pause les vidéos non visibles
            // et on stoppe les iframes YouTube via postMessage (require enablejsapi=1 dans l'URL)
            glide.on('run', () => {
                const slides = container.querySelectorAll('.glide__slide');
                slides.forEach((slide, i) => {
                    const v = slide.querySelector('video');
                    if (v) {
                        if (i !== glide.index) { v.pause(); }
                    }
                    const iframe = slide.querySelector('iframe');
                    if (iframe && i !== glide.index) {
                        try {
                            // Demande à l'API du player YouTube d'arrêter la vidéo
                            iframe.contentWindow.postMessage('{"event":"command","func":"stopVideo","args":""}', '*');
                        } catch (e) { /* silent */ }
                    }
                });
            });
            glide.mount();
            carouselInstances.set(overlay.id, { glide, container });
        }
    }

    function destroyAllCarousels() {
        for (const [id, inst] of carouselInstances) {
            try { inst.glide.destroy(); } catch (e) { }
            const vids = inst.container.querySelectorAll('video');
            vids.forEach(v => { v.pause(); v.currentTime = 0; });
            inst.container.innerHTML = '';
        }
        carouselInstances.clear();
    }

    function onHashChangeOrLoad() {
        const hash = window.location.hash || '';
        if (hash.startsWith('#overlay')) {
            const overlay = document.querySelector(hash);
            if (overlay) mountCarouselForOverlay(overlay);
        } else {
            // fermeture de popup
            destroyAllCarousels();
        }
    }

    function initOverlayCarousels() {
        window.addEventListener('hashchange', onHashChangeOrLoad);
        // Au chargement, si une overlay est ciblée, monter son carrousel
        window.addEventListener('load', onHashChangeOrLoad);
        // Appel initial (au cas où la page est chargée avec un hash)
        onHashChangeOrLoad();
    }

    // --- INITIALISATION ---
    // Appelle la fonction principale d'initialisation du portfolio.
    initPortfolio();
    // Initialise les carrousels dans les popups (Glide.js)
    initOverlayCarousels();
});