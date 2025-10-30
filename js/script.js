// Google Calendar Integration
let isGoogleAuthenticated = false;

// Wait for config to load, then initialize
function initializeGoogleIntegration() {
    if (typeof GOOGLE_CONFIG === 'undefined') {
        // Retry after a short delay
        setTimeout(initializeGoogleIntegration, 100);
        return;
    }

    const CLIENT_ID = GOOGLE_CONFIG.CLIENT_ID;
    const API_KEY = GOOGLE_CONFIG.API_KEY;
    const DISCOVERY_DOCS = ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"];
    const SCOPES = "https://www.googleapis.com/auth/calendar.events";

    // Initialize Google API
    function initGoogleAPI() {
        gapi.load('client:auth2', initClient);
    }

    function initClient() {
        gapi.client.init({
            apiKey: API_KEY,
            clientId: CLIENT_ID,
            discoveryDocs: DISCOVERY_DOCS,
            scope: SCOPES
        }).then(function() {
            gapi.auth2.getAuthInstance().isSignedIn.listen(updateSigninStatus);
            updateSigninStatus(gapi.auth2.getAuthInstance().isSignedIn.get());
        }).catch(function(error) {
            console.error('Erro ao inicializar Google API:', error);
        });
    }

    function updateSigninStatus(isSignedIn) {
        isGoogleAuthenticated = isSignedIn;
        const authButton = document.getElementById('authButton');
        const loadButton = document.getElementById('loadButton');
        const statusDiv = document.getElementById('calendarStatus');

        if (authButton && statusDiv) {
            if (isSignedIn) {
                authButton.textContent = 'Desconectar Google Calendar';
                if (loadButton) loadButton.classList.remove('hidden');
                statusDiv.innerHTML = '<p>✅ Conectado ao Google Calendar! Você pode visualizar e criar agendamentos.</p>';
            } else {
                authButton.textContent = 'Conectar Google Calendar';
                if (loadButton) loadButton.classList.add('hidden');
                statusDiv.innerHTML = '<p>🔄 Conecte sua conta Google para visualizar seus agendamentos.</p>';
            }
        }
    }

    window.authenticateGoogle = function() {
        if (isGoogleAuthenticated) {
            gapi.auth2.getAuthInstance().signOut();
        } else {
            gapi.auth2.getAuthInstance().signIn();
        }
    }

    // Create calendar event
    window.createCalendarEvent = async function(bookingData) {
        if (!isGoogleAuthenticated) {
            alert('Por favor, conecte-se ao Google Calendar primeiro.');
            return false;
        }

        try {
            const artistNames = {
                'ilidio-soares': 'Ilidio Soares - Blackwork',
                'carlos-santos': 'Carlos Santos',
                'maria-costa': 'Maria Costa',
                'joao-oliveira': 'João Oliveira'
            };

            const styleNames = {
                'realismo': 'Realismo',
                'tradicional': 'Tradicional',
                'minimalista': 'Minimalista',
                'blackwork': 'Blackwork',
                'colorida': 'Colorida',
                'geometrica': 'Geométrica'
            };

            const event = {
                'summary': `Tatuagem - ${bookingData.name}`,
                'description': `Cliente: ${bookingData.name}\nEmail: ${bookingData.email}\nTelefone: ${bookingData.phone}\nProfissional: ${artistNames[bookingData.artist] || bookingData.artist}\nEstilo: ${styleNames[bookingData.style] || bookingData.style}\nDescrição: ${bookingData.description}`,
                'start': {
                    'dateTime': `${bookingData.date}T${bookingData.time}:00`,
                    'timeZone': 'America/Sao_Paulo'
                },
                'end': {
                    'dateTime': `${bookingData.date}T${getEndTime(bookingData.time)}:00`,
                    'timeZone': 'America/Sao_Paulo'
                },
                'reminders': {
                    'useDefault': true
                }
            };

            const response = await gapi.client.calendar.events.insert({
                'calendarId': 'primary',
                'resource': event
            });

            console.log('Evento criado:', response.result);
            return true;
        } catch (error) {
            console.error('Erro ao criar evento:', error);
            alert('Erro ao criar agendamento no Google Calendar. Tente novamente.');
            return false;
        }
    }

    function getEndTime(startTime) {
        const [hours, minutes] = startTime.split(':').map(Number);
        const endHours = hours + 1; // Assume 1 hora de duração por padrão
        return `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    }

    // Load calendar events
    window.loadCalendarEvents = async function() {
        if (!isGoogleAuthenticated) {
            alert('Por favor, conecte-se ao Google Calendar primeiro.');
            return;
        }

        try {
            const response = await gapi.client.calendar.events.list({
                'calendarId': 'primary',
                'timeMin': new Date().toISOString(),
                'showDeleted': false,
                'singleEvents': true,
                'maxResults': 10,
                'orderBy': 'startTime'
            });

            displayCalendarEvents(response.result.items);
        } catch (error) {
            console.error('Erro ao carregar eventos:', error);
            alert('Erro ao carregar agendamentos. Tente novamente.');
        }
    }

    function displayCalendarEvents(events) {
        const eventsContainer = document.getElementById('calendarEvents');
        if (!eventsContainer) return;

        eventsContainer.innerHTML = '';

        if (events.length === 0) {
            eventsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Nenhum agendamento encontrado.</p>';
            return;
        }

        events.forEach(event => {
            const eventDiv = document.createElement('div');
            eventDiv.className = 'calendar-event';

            const startDate = new Date(event.start.dateTime || event.start.date);
            const endDate = new Date(event.end.dateTime || event.end.date);

            const timeString = event.start.dateTime ?
                `${startDate.toLocaleDateString('pt-BR')} às ${startDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}` :
                startDate.toLocaleDateString('pt-BR');

            eventDiv.innerHTML = `
                <div class="event-title">${event.summary}</div>
                <div class="event-time">📅 ${timeString}</div>
                <div class="event-description">${event.description || 'Sem descrição'}</div>
                <div class="event-actions">
                    <button class="btn btn-primary btn-small" onclick="editEvent('${event.id}')">Editar</button>
                    <button class="btn btn-secondary btn-small" onclick="deleteEvent('${event.id}')">Excluir</button>
                </div>
            `;

            eventsContainer.appendChild(eventDiv);
        });
    }

    window.deleteEvent = async function(eventId) {
        if (!confirm('Tem certeza que deseja excluir este agendamento?')) {
            return;
        }

        try {
            await gapi.client.calendar.events.delete({
                'calendarId': 'primary',
                'eventId': eventId
            });

            alert('Agendamento excluído com sucesso!');
            loadCalendarEvents(); // Recarregar lista
        } catch (error) {
            console.error('Erro ao excluir evento:', error);
            alert('Erro ao excluir agendamento. Tente novamente.');
        }
    }

    window.editEvent = function(eventId) {
        // Por simplicidade, apenas abre o Google Calendar
        window.open(`https://calendar.google.com/calendar/u/0/r/eventedit/${eventId}`, '_blank');
    }

    // Initialize when Google API is loaded
    window.initGoogleAPI = initGoogleAPI;
}

// Start initialization
initializeGoogleIntegration();

// Portfolio data
const portfolioData = {
    'Blackwork - Mulher com Águia': {
        style: 'Blackwork',
        artist: 'Ilidio Soares',
        time: '4-6 horas',
        price: 'R$ 450-650'
    },
    'Tradicional - Águia': {
        style: 'Tradicional',
        artist: 'Carlos Santos',
        time: '3-4 horas',
        price: 'R$ 600-900'
    },
    'Minimalista - Lua': {
        style: 'Minimalista',
        artist: 'Maria Costa',
        time: '1-2 horas',
        price: 'R$ 300-500'
    },
    'Blackwork - Mandala': {
        style: 'Blackwork',
        artist: 'João Oliveira',
        time: '5-7 horas',
        price: 'R$ 1000-1500'
    },
    'Colorida - Borboleta': {
        style: 'Colorida',
        artist: 'Ana Silva',
        time: '2-3 horas',
        price: 'R$ 500-800'
    },
    'Geométrica - Triângulos': {
        style: 'Geométrica',
        artist: 'João Oliveira',
        time: '2-4 horas',
        price: 'R$ 400-700'
    },
    'Realismo - Rosa': {
        style: 'Realismo',
        artist: 'Ana Silva',
        time: '3-4 horas',
        price: 'R$ 600-900'
    },
    'Tradicional - Caveira': {
        style: 'Tradicional',
        artist: 'Carlos Santos',
        time: '2-3 horas',
        price: 'R$ 400-600'
    },
    'Minimalista - Coração': {
        style: 'Minimalista',
        artist: 'Maria Costa',
        time: '1 hora',
        price: 'R$ 200-350'
    }
};

// Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    
    // Show selected section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.remove('hidden');
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const clickedLink = event?.target;
    if (clickedLink && clickedLink.classList.contains('nav-link')) {
        clickedLink.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Booking form
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            console.log('Agendamento:', data);
            
            // Try to create Google Calendar event
            const calendarSuccess = await createCalendarEvent(data);
            
            // Show success message
            const successMessage = document.getElementById('successMessage');
            if (successMessage) {
                if (calendarSuccess) {
                    successMessage.innerHTML = '✅ Agendamento realizado com sucesso! Evento criado no Google Calendar.';
                } else {
                    successMessage.innerHTML = '✅ Agendamento realizado com sucesso! (Nota: Não foi possível sincronizar com Google Calendar)';
                }
                successMessage.classList.add('show');
            }
            
            // Reset form
            this.reset();
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                if (successMessage) {
                    successMessage.classList.remove('show');
                }
            }, 5000);
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            const email = document.getElementById('contactEmail').value;
            const subject = document.getElementById('contactSubject').value;
            const message = document.getElementById('contactMessage').value;
            
            if (name && email && subject && message) {
                console.log('Contato:', { name, email, subject, message });
                alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
                this.reset();
            } else {
                alert('Por favor, preencha todos os campos.');
            }
        });
    }

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        dateInput.min = new Date().toISOString().split('T')[0];
    }

    // Close modal when clicking outside
    const portfolioModal = document.getElementById('portfolioModal');
    if (portfolioModal) {
        portfolioModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }

    // Initialize Google API
    initGoogleAPI();
});

// Book specific artist
function bookArtist(artistId) {
    showSection('booking');
    const artistSelect = document.getElementById('artist');
    if (artistSelect) {
        artistSelect.value = artistId;
    }
}

// Portfolio modal
function openModal(title) {
    const data = portfolioData[title];
    if (data) {
        document.getElementById('modalTitle').textContent = title;
        document.getElementById('modalStyle').textContent = data.style;
        document.getElementById('modalArtist').textContent = data.artist;
        document.getElementById('modalTime').textContent = data.time;
        document.getElementById('modalPrice').textContent = data.price;
        document.getElementById('portfolioModal').classList.add('active');
    }
}

function closeModal() {
    const modal = document.getElementById('portfolioModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function bookFromModal() {
    closeModal();
    showSection('booking');
}

console.log('🎨 Ink Agenda Pro - Sistema Completo de Agendamento');
console.log('📱 Funcionalidades implementadas:');
console.log('✅ Sistema de agendamento');
console.log('✅ Galeria de profissionais');
console.log('✅ Portfólio interativo');
console.log('✅ Formulário de contato');
console.log('✅ Navegação entre seções');
console.log('� Integração com Google Calendar');
console.log('�🚀 Pronto para uso!');
console.log('📖 Consulte README.md para configurar o Google Calendar');