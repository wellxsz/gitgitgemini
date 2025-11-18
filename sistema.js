// Sistema NEXUS - Funcionalidades Interativas

// Login System
document.addEventListener('DOMContentLoaded', function() {
    
    // Login Page Functionality
    if (window.location.pathname.includes('login.html')) {
        const loginForm = document.querySelector('form');
        const userTypeBtns = document.querySelectorAll('.user-type-btn');
        let selectedUserType = null;

        userTypeBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                userTypeBtns.forEach(b => b.style.borderColor = '#E0E0E0');
                this.style.borderColor = '#092F76';
                this.style.background = '#f0f4f8';
                selectedUserType = this.textContent.trim();
            });
        });

        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const userType = selectedUserType || 'Coordenação';
                
                // Redirect based on user type
                switch(userType) {
                    case 'Aluno':
                        window.location.href = 'dashboard_aluno.html';
                        break;
                    case 'Professor':
                        window.location.href = 'dashboard-professor.html';
                        break;
                    case 'Coordenação':
                        window.location.href = 'dashboard-coordenacao.html';
                        break;
                    case 'Secretaria':
                        window.location.href = 'dashboard-secretaria.html';
                        break;
                    default:
                        window.location.href = 'dashboard-coordenacao.html';
                }
            });
        }
    }

    // Index Page - Login Button
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            window.location.href = 'login.html';
        });
    }

    // Search Functionality
    const searchInputs = document.querySelectorAll('.search-bar input');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const table = this.closest('.table-container')?.querySelector('tbody');
            
            if (table) {
                const rows = table.querySelectorAll('tr');
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            }
        });
    });

    // Grade Input Functionality
    const gradeInputs = document.querySelectorAll('.notas-table input[type="number"]');
    gradeInputs.forEach(input => {
        input.addEventListener('change', function() {
            const value = parseFloat(this.value);
            const statusCell = this.closest('tr').querySelector('.nota-status');
            
            if (statusCell) {
                statusCell.classList.remove('aprovado', 'recuperacao', 'reprovado');
                
                if (value >= 7) {
                    statusCell.textContent = 'Aprovado';
                    statusCell.classList.add('aprovado');
                } else if (value >= 5) {
                    statusCell.textContent = 'Recuperação';
                    statusCell.classList.add('recuperacao');
                } else {
                    statusCell.textContent = 'Reprovado';
                    statusCell.classList.add('reprovado');
                }
            }
        });
    });

    // Save Grades Button
    const btnSalvarNotas = document.querySelector('.btn-salvar-notas');
    if (btnSalvarNotas) {
        btnSalvarNotas.addEventListener('click', function() {
            alert('Notas salvas com sucesso!');
            console.log('[v0] Grades saved successfully');
        });
    }

    // Attendance Checkbox Logic
    const attendanceCheckboxes = document.querySelectorAll('.checkbox-container input[type="checkbox"]');
    attendanceCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const container = this.closest('.checkbox-container');
            const checkboxes = container.querySelectorAll('input[type="checkbox"]');
            
            if (this.checked) {
                checkboxes.forEach(cb => {
                    if (cb !== this) cb.checked = false;
                });
            }
        });
    });

    // Save Attendance Button
    const btnSalvarFrequencia = document.querySelector('.btn-salvar-frequencia');
    if (btnSalvarFrequencia) {
        btnSalvarFrequencia.addEventListener('click', function() {
            alert('Frequência salva com sucesso!');
            console.log('[v0] Attendance saved successfully');
        });
    }

    // Report Generation
    const reportButtons = document.querySelectorAll('.btn-gerar');
    reportButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const reportName = this.closest('.relatorio-card').querySelector('h3').textContent;
            alert(`Gerando relatório: ${reportName}`);
            console.log('[v0] Generating report:', reportName);
            
            // Simulate download
            setTimeout(() => {
                alert('Relatório gerado com sucesso!');
            }, 1000);
        });
    });

    // Calendar Navigation
    const calendarNavBtns = document.querySelectorAll('.mes-nav button');
    if (calendarNavBtns.length > 0) {
        const monthTitle = document.querySelector('.mes-nav h2');
        const months = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 
                       'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
        let currentMonth = 9; // October (0-indexed)
        let currentYear = 2025;

        calendarNavBtns[0].addEventListener('click', function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            monthTitle.textContent = `${months[currentMonth]} ${currentYear}`;
        });

        calendarNavBtns[1].addEventListener('click', function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            monthTitle.textContent = `${months[currentMonth]} ${currentYear}`;
        });
    }

    // Calendar Day Click
    const calendarDays = document.querySelectorAll('.dia');
    calendarDays.forEach(day => {
        if (day.textContent.trim()) {
            day.addEventListener('click', function() {
                calendarDays.forEach(d => d.classList.remove('hoje'));
                this.classList.add('hoje');
            });
        }
    });

    // New Communication Button
    const btnNovoComunicado = document.querySelector('.btn-novo-comunicado');
    if (btnNovoComunicado) {
        btnNovoComunicado.addEventListener('click', function() {
            alert('Modal de novo comunicado abriria aqui');
            console.log('[v0] Open new communication modal');
        });
    }

    // Communication Actions
    const comunicadoAcoes = document.querySelectorAll('.comunicado-acoes .btn-acao');
    comunicadoAcoes.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.querySelector('i').className;
            if (action.includes('pencil')) {
                alert('Editar comunicado');
            } else if (action.includes('trash')) {
                if (confirm('Tem certeza que deseja excluir este comunicado?')) {
                    this.closest('.comunicado-card').remove();
                }
            } else if (action.includes('share')) {
                alert('Compartilhar comunicado');
            }
        });
    });

    // Settings Save Buttons
    const btnsSalvar = document.querySelectorAll('.btn-salvar');
    btnsSalvar.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Configurações salvas com sucesso!');
            console.log('[v0] Settings saved');
        });
    });

    // Material Upload (if exists)
    const uploadBtns = document.querySelectorAll('.btn-upload-material');
    uploadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.createElement('input');
            input.type = 'file';
            input.multiple = true;
            input.accept = '.pdf,.doc,.docx,.ppt,.pptx';
            
            input.addEventListener('change', function() {
                const files = Array.from(this.files);
                alert(`${files.length} arquivo(s) selecionado(s):\n${files.map(f => f.name).join('\n')}`);
                console.log('[v0] Files selected:', files);
            });
            
            input.click();
        });
    });

    // Material Download
    const downloadBtns = document.querySelectorAll('.btn-download');
    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const materialName = this.closest('.material-card').querySelector('h3').textContent;
            alert(`Baixando: ${materialName}`);
            console.log('[v0] Downloading material:', materialName);
        });
    });

    // Filter Changes
    const filterSelects = document.querySelectorAll('.filtros-container select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            console.log('[v0] Filter changed:', this.value);
        });
    });

    // Table Action Icons
    const actionIcons = document.querySelectorAll('.action-icon');
    actionIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.querySelector('i').className;
            const row = this.closest('tr');
            const name = row.querySelector('td').textContent;
            
            if (action.includes('pencil')) {
                alert(`Editar: ${name}`);
            } else if (action.includes('eye')) {
                alert(`Visualizar: ${name}`);
            } else if (action.includes('trash')) {
                if (confirm(`Excluir: ${name}?`)) {
                    row.remove();
                }
            } else if (action.includes('users')) {
                alert(`Gerenciar alunos de: ${name}`);
            }
        });
    });

    // Toggle Switches
    const toggleSwitches = document.querySelectorAll('.toggle-switch input');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const label = this.closest('.config-item').querySelector('h3').textContent;
            console.log('[v0] Toggle changed:', label, this.checked);
        });
    });

    // Smooth Scroll for Navigation Links
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Form Validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('input[required]');
            let valid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    input.style.borderColor = '#dc3545';
                } else {
                    input.style.borderColor = '#E0E0E0';
                }
            });
            
            if (!valid) {
                e.preventDefault();
                alert('Por favor, preencha todos os campos obrigatórios.');
            }
        });
    });

    console.log('[v0] NEXUS System initialized successfully');
});

// Utility Functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function formatDate(date) {
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    return new Date(date).toLocaleDateString('pt-BR', options);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
