// Main JavaScript for GB - Live Report
document.addEventListener('DOMContentLoaded', function() {
    // Toggle sidebar on mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Initialize charts if they exist
    initializeCharts();
    
    // Form validation
    setupFormValidation();
    
    // Dynamic table sorting
    setupTableSorting();
    
    // Notification system
    setupNotifications();
    
    // Responsive adjustments
    handleResponsive();
    
    // Add event listeners for interactive elements
    addInteractiveElements();
});

// Initialize all charts on the page
function initializeCharts() {
    // Revenue chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                datasets: [{
                    label: 'Pendapatan (Rp Juta)',
                    data: [18, 22, 19, 25, 23, 25.5],
                    backgroundColor: '#2d3748',
                    borderColor: '#2d3748',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Grafik Pendapatan Bulanan'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Hourly revenue chart
    const hourlyCtx = document.getElementById('hourlyRevenueChart');
    if (hourlyCtx) {
        new Chart(hourlyCtx, {
            type: 'line',
            data: {
                labels: ['02:00', '06:00', '10:00', '14:00', '18:00', '23:00'],
                datasets: [{
                    label: 'Rata-rata Pendapatan per Jam (Juta)',
                    data: [0.9, 1.8, 3.6, 3.6, 2.7, 0.9],
                    fill: true,
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    borderColor: '#667eea',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: 'Rata-rata Pendapatan per Jam'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Daily chart
    const dailyCtx = document.getElementById('dailyChart');
    if (dailyCtx) {
        new Chart(dailyCtx, {
            type: 'bar',
            data: {
                labels: ['26 Aug', '27 Aug', '28 Aug', '29 Aug', '30 Aug', '31 Aug', '01 Sep'],
                datasets: [{
                    label: 'Jumlah Transaksi',
                    data: [35, 38, 32, 30, 45, 42, 31],
                    backgroundColor: '#667eea'
                }, {
                    label: 'Pendapatan (Rp Juta)',
                    data: [1.2, 1.5, 1.1, 1.0, 1.8, 1.6, 1.1],
                    backgroundColor: '#764ba2',
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Transaksi Harian'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Jumlah Transaksi'
                        }
                    },
                    y1: {
                        beginAtZero: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Pendapatan (Juta)'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });
    }
    
    // Vehicle distribution chart
    const vehicleCtx = document.getElementById('vehicleChart');
    if (vehicleCtx) {
        new Chart(vehicleCtx, {
            type: 'pie',
            data: {
                labels: ['Motor', 'Mobil', 'Truck/Box'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: [
                        '#667eea',
                        '#764ba2',
                        '#f093fb'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    },
                    title: {
                        display: true,
                        text: 'Distribusi Jenis Kendaraan'
                    }
                }
            }
        });
    }
}

// Setup form validation
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.classList.add('error');
                    isValid = false;
                } else {
                    field.classList.remove('error');
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                showNotification('Harap lengkapi semua field yang wajib diisi', 'error');
            }
        });
    });
}

// Setup table sorting
function setupTableSorting() {
    const sortableHeaders = document.querySelectorAll('th[data-sortable="true"]');
    sortableHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const table = this.closest('table');
            const columnIndex = Array.from(this.parentNode.children).indexOf(this);
            const isAscending = !this.classList.contains('sorted-asc');
            
            // Reset all sort indicators
            table.querySelectorAll('th').forEach(th => {
                th.classList.remove('sorted-asc', 'sorted-desc');
            });
            
            // Set current sort indicator
            this.classList.toggle('sorted-asc', isAscending);
            this.classList.toggle('sorted-desc', !isAscending);
            
            // Sort table rows
            sortTable(table, columnIndex, isAscending);
        });
    });
}

// Sort table by column
function sortTable(table, columnIndex, ascending) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aText = a.children[columnIndex].textContent.trim();
        const bText = b.children[columnIndex].textContent.trim();
        
        // Try to sort as numbers first
        const aNum = parseFloat(aText.replace(/[^0-9.-]+/g,""));
        const bNum = parseFloat(bText.replace(/[^0-9.-]+/g,""));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return ascending ? aNum - bNum : bNum - aNum;
        }
        
        // Sort as strings
        return ascending ? 
            aText.localeCompare(bText) : 
            bText.localeCompare(aText);
    });
    
    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));
}

// Setup notifications
function setupNotifications() {
    // This would typically integrate with a notification system
    window.showNotification = function(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after delay
        setTimeout(() => {
            notification.remove();
        }, 3000);
    };
}

// Handle responsive adjustments
function handleResponsive() {
    function adjustLayout() {
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');
        
        if (window.innerWidth < 768) {
            // Mobile layout
            if (sidebar) sidebar.classList.add('mobile');
            if (mainContent) mainContent.classList.add('mobile');
        } else {
            // Desktop layout
            if (sidebar) sidebar.classList.remove('mobile');
            if (mainContent) mainContent.classList.remove('mobile');
        }
    }
    
    // Initial adjustment
    adjustLayout();
    
    // Adjust on resize
    window.addEventListener('resize', adjustLayout);
}

// Add event listeners for interactive elements
function addInteractiveElements() {
    // Action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim().toLowerCase();
            
            switch(action) {
                case 'edit':
                    showNotification('Fungsi edit akan dibuka di versi berikutnya', 'info');
                    break;
                case 'hapus':
                    if (confirm('Apakah Anda yakin ingin menghapus item ini?')) {
                        showNotification('Item berhasil dihapus', 'success');
                        this.closest('tr').remove();
                    }
                    break;
                default:
                    showNotification('Fungsi belum diimplementasikan', 'warning');
            }
        });
    });
    
    // Search functionality
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        input.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const table = this.closest('.table-container').querySelector('table');
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    });
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR'
    }).format(amount);
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

// Export functions for global use
window.GBReport = {
    formatCurrency,
    formatDate,
    showNotification
};