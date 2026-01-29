:root {
    --primary: #2563eb;
    --primary-dark: #1d4ed8;
    --primary-light: #3b82f6;
    --secondary: #06b6d4;
    --secondary-dark: #0891b2;
    --accent: #8b5cf6;
    --success: #10b981;
    --danger: #ef4444;
    --warning: #f59e0b;
    --info: #0ea5e9;
    
    --black: #000000;
    --dark-1: #0a0a0a;
    --dark-2: #111111;
    --dark-3: #1a1a1a;
    --dark-4: #222222;
    --dark-blue-1: #001233;
    --dark-blue-2: #001845;
    --dark-blue-3: #0353a4;
    
    --gray-1: #2d3748;
    --gray-2: #4a5568;
    --gray-3: #718096;
    --gray-4: #a0aec0;
    
    --light: #f8fafc;
    --lighter: #ffffff;
    
    --card-bg: rgba(0, 18, 51, 0.6);
    --card-border: rgba(59, 130, 246, 0.15);
    --glass: rgba(0, 24, 69, 0.5);
    --glass-border: rgba(59, 130, 246, 0.1);
    
    --neon-glow: 0 0 25px rgba(37, 99, 235, 0.25);
    --glow-blue: 0 0 20px rgba(6, 182, 212, 0.3);
    
    --border-radius-xl: 28px;
    --border-radius-lg: 20px;
    --border-radius-md: 14px;
    --border-radius-sm: 10px;
    
    --transition-slow: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    --transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-fast: all 0.2s ease;
    
    --shadow-3d: 0 25px 50px rgba(0, 0, 0, 0.4);
    --shadow-lg: 0 20px 40px rgba(0, 0, 0, 0.3);
    --shadow-md: 0 10px 30px rgba(0, 0, 0, 0.25);
    --shadow-sm: 0 5px 20px rgba(0, 0, 0, 0.2);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    background: linear-gradient(145deg, var(--black) 0%, var(--dark-blue-1) 50%, var(--dark-1) 100%);
    color: var(--light);
    min-height: 100vh;
    overflow-x: hidden;
    position: relative;
    font-weight: 400;
    line-height: 1.6;
}

body::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
        radial-gradient(circle at 10% 15%, rgba(37, 99, 235, 0.2) 0%, transparent 35%),
        radial-gradient(circle at 90% 25%, rgba(6, 182, 212, 0.15) 0%, transparent 35%),
        radial-gradient(circle at 50% 85%, rgba(139, 92, 246, 0.1) 0%, transparent 35%),
        radial-gradient(circle at 25% 50%, rgba(0, 0, 0, 0.8) 0%, transparent 50%);
    z-index: -2;
    pointer-events: none;
}

/* Grid Background */
.grid-bg {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: 
        linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px);
    background-size: 50px 50px;
    z-index: -1;
    opacity: 0.2;
    pointer-events: none;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
    width: 12px;
    height: 12px;
}

::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    margin: 4px;
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary), var(--secondary));
    border-radius: 10px;
    border: 3px solid transparent;
    background-clip: padding-box;
    transition: var(--transition);
}

::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, var(--primary-dark), var(--primary));
    transform: scale(1.1);
}

/* Header */
.header {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 18, 51, 0.9) 100%);
    backdrop-filter: blur(40px);
    border-bottom: 1px solid rgba(37, 99, 235, 0.2);
    padding: 1.5rem 4rem;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: var(--shadow-lg);
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 2000px;
    margin: 0 auto;
}

.logo-container {
    display: flex;
    align-items: center;
    gap: 1.8rem;
    position: relative;
}

.logo-icon {
    background: linear-gradient(145deg, var(--primary), var(--accent));
    width: 60px;
    height: 60px;
    border-radius: var(--border-radius-md);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    box-shadow: var(--neon-glow);
    position: relative;
    overflow: hidden;
    transition: var(--transition);
}

.logo-icon::after {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.15), transparent 70%);
    animation: shine 6s infinite linear;
}

@keyframes shine {
    0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
    100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

.logo-text h1 {
    font-family: 'Montserrat', sans-serif;
    font-size: 2.4rem;
    font-weight: 800;
    background: linear-gradient(90deg, var(--light), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: -0.5px;
    line-height: 1.1;
    text-shadow: 0 2px 10px rgba(6, 182, 212, 0.3);
}

.logo-text p {
    font-size: 0.95rem;
    color: var(--gray-4);
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-top: 0.5rem;
}

.controls-container {
    display: flex;
    align-items: center;
    gap: 2.5rem;
}

.month-selector {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    background: var(--glass);
    padding: 1rem 2rem;
    border-radius: var(--border-radius-lg);
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(30px);
    transition: var(--transition);
    box-shadow: var(--shadow-sm);
}

.month-selector:hover {
    border-color: var(--primary);
    box-shadow: var(--neon-glow);
    transform: translateY(-2px);
}

.month-selector label {
    font-size: 0.95rem;
    font-weight: 600;
    color: var(--secondary);
    display: flex;
    align-items: center;
    gap: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.8px;
}

#monthPicker {
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(59, 130, 246, 0.3);
    color: white;
    padding: 0.9rem 1.4rem;
    border-radius: var(--border-radius-sm);
    font-size: 1rem;
    cursor: pointer;
    transition: var(--transition);
    min-width: 220px;
    font-weight: 500;
    font-family: 'Inter', sans-serif;
}

#monthPicker:focus {
    outline: none;
    border-color: var(--secondary);
    box-shadow: 0 0 0 4px rgba(6, 182, 212, 0.2);
    background: rgba(0, 0, 0, 0.6);
}

input[type="month"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
    cursor: pointer;
    opacity: 0.8;
    transition: var(--transition);
    padding: 5px;
    border-radius: 4px;
    background: rgba(255, 255, 255, 0.1);
}

input[type="month"]::-webkit-calendar-picker-indicator:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
}

/* Main Container */
.main-container {
    max-width: 2000px;
    margin: 3rem auto;
    padding: 0 4rem;
}

/* Stats Grid */
.stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
    gap: 2.5rem;
    margin-bottom: 3.5rem;
}

.stat-card {
    background: linear-gradient(145deg, var(--dark-blue-1), rgba(0, 24, 69, 0.8));
    backdrop-filter: blur(40px);
    border-radius: var(--border-radius-xl);
    padding: 2.5rem;
    border: 1px solid rgba(37, 99, 235, 0.2);
    transition: var(--transition);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    box-shadow: var(--shadow-md);
}

.stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 6px;
    height: 100%;
    background: linear-gradient(180deg, var(--primary), var(--secondary));
}

.stat-card::after {
    content: '';
    position: absolute;
    top: -100%;
    left: -100%;
    width: 300%;
    height: 300%;
    background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.03), transparent);
    transform: rotate(45deg);
    transition: var(--transition-slow);
}

.stat-card:hover {
    transform: translateY(-12px) scale(1.02);
    border-color: rgba(37, 99, 235, 0.4);
    box-shadow: var(--shadow-3d);
}

.stat-card:hover::after {
    transform: rotate(45deg) translateX(100%);
}

.stat-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2.2rem;
}

.stat-icon {
    width: 65px;
    height: 65px;
    border-radius: var(--border-radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    background: rgba(255, 255, 255, 0.08);
    color: var(--secondary);
    position: relative;
    z-index: 1;
    box-shadow: inset 0 0 20px rgba(6, 182, 212, 0.2);
}

.stat-trend {
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-size: 0.95rem;
    font-weight: 700;
    padding: 0.6rem 1.2rem;
    border-radius: 25px;
    background: rgba(16, 185, 129, 0.15);
    color: var(--success);
    position: relative;
    z-index: 1;
    border: 1px solid rgba(16, 185, 129, 0.2);
}

.stat-trend.down {
    background: rgba(239, 68, 68, 0.15);
    color: var(--danger);
    border-color: rgba(239, 68, 68, 0.2);
}

.stat-trend.warning {
    background: rgba(245, 158, 11, 0.15);
    color: var(--warning);
    border-color: rgba(245, 158, 11, 0.2);
}

.stat-value {
    font-size: 3.2rem;
    font-weight: 800;
    margin: 1.2rem 0;
    font-family: 'Montserrat', sans-serif;
    background: linear-gradient(90deg, var(--light), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    position: relative;
    z-index: 1;
    text-shadow: 0 2px 10px rgba(6, 182, 212, 0.2);
}

.stat-label {
    color: var(--gray-4);
    font-size: 1.1rem;
    font-weight: 500;
    position: relative;
    z-index: 1;
}

/* Dashboard Layout */
.dashboard-layout {
    display: grid;
    grid-template-columns: 3fr 1.2fr;
    gap: 3rem;
    margin-bottom: 4rem;
    min-height: 800px;
}

@media (max-width: 1600px) {
    .dashboard-layout {
        grid-template-columns: 1fr;
        grid-template-rows: auto auto;
    }
    
    .left-panel {
        order: 1;
    }
    
    .right-panel {
        order: 2;
    }
}

/* Panels */
.panel {
    background: linear-gradient(145deg, var(--dark-blue-1), rgba(0, 24, 69, 0.8));
    backdrop-filter: blur(40px);
    border-radius: var(--border-radius-xl);
    border: 1px solid rgba(37, 99, 235, 0.2);
    overflow: hidden;
    transition: var(--transition);
    box-shadow: var(--shadow-md);
    height: fit-content;
    min-height: 700px;
}

.task-panel {
    min-height: 800px;
    display: flex;
    flex-direction: column;
}

.attendance-panel {
    min-height: 800px;
    display: flex;
    flex-direction: column;
}

.panel:hover {
    border-color: rgba(37, 99, 235, 0.4);
    box-shadow: var(--shadow-3d);
}

.panel-header {
    padding: 2.2rem;
    border-bottom: 1px solid rgba(37, 99, 235, 0.2);
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: rgba(0, 18, 51, 0.5);
}

.panel-title {
    display: flex;
    align-items: center;
    gap: 1.5rem;
}

.panel-icon {
    width: 58px;
    height: 58px;
    border-radius: var(--border-radius-lg);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    background: linear-gradient(145deg, var(--primary), var(--accent));
    color: white;
    box-shadow: var(--neon-glow);
}

.panel-title-text h3 {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--light);
    margin-bottom: 0.4rem;
    font-family: 'Montserrat', sans-serif;
}

.panel-title-text p {
    font-size: 1rem;
    color: var(--gray-4);
    font-weight: 500;
}

/* Action Buttons */
.action-buttons {
    display: flex;
    gap: 1.2rem;
}

.btn {
    padding: 1rem 2.2rem;
    border-radius: var(--border-radius-md);
    border: none;
    font-weight: 600;
    font-size: 1rem;
    cursor: pointer;
    transition: var(--transition);
    display: flex;
    align-items: center;
    gap: 0.9rem;
    font-family: 'Inter', sans-serif;
    position: relative;
    overflow: hidden;
    letter-spacing: 0.5px;
    text-transform: uppercase;
}

.btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: 0.7s;
}

.btn:hover::before {
    left: 100%;
}

.btn-primary {
    background: linear-gradient(145deg, var(--primary), var(--primary-dark));
    color: white;
    box-shadow: 0 5px 20px rgba(37, 99, 235, 0.4);
    border: 1px solid rgba(37, 99, 235, 0.3);
}

.btn-primary:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(37, 99, 235, 0.6);
}

.btn-success {
    background: linear-gradient(145deg, var(--success), #0da271);
    color: white;
    box-shadow: 0 5px 20px rgba(16, 185, 129, 0.4);
    border: 1px solid rgba(16, 185, 129, 0.3);
}

.btn-success:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(16, 185, 129, 0.6);
}

.btn-danger {
    background: linear-gradient(145deg, var(--danger), #dc2626);
    color: white;
    box-shadow: 0 5px 20px rgba(239, 68, 68, 0.4);
    border: 1px solid rgba(239, 68, 68, 0.3);
}

.btn-danger:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(239, 68, 68, 0.6);
}

.btn-outline {
    background: transparent;
    border: 2px solid var(--primary);
    color: var(--primary);
}

.btn-outline:hover {
    background: var(--primary);
    color: white;
}

/* Tables */
.table-wrapper {
    padding: 0 2.2rem 2.2rem;
    overflow-x: auto;
    flex: 1;
    display: flex;
    flex-direction: column;
}

.modern-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    min-width: 900px;
    flex: 1;
}

.modern-table thead {
    background: rgba(37, 99, 235, 0.1);
    border-radius: var(--border-radius-md) var(--border-radius-md) 0 0;
}

.modern-table th {
    padding: 1.6rem 1.4rem;
    text-align: left;
    font-weight: 700;
    color: var(--secondary);
    border-bottom: 2px solid rgba(6, 182, 212, 0.3);
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    white-space: nowrap;
    font-family: 'Montserrat', sans-serif;
    background: rgba(0, 24, 69, 0.5);
}

.modern-table tbody tr {
    transition: var(--transition);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.modern-table tbody tr:hover {
    background: rgba(37, 99, 235, 0.08);
    transform: translateX(10px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.modern-table td {
    padding: 1.6rem 1.4rem;
    font-weight: 500;
    border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    vertical-align: middle;
}

/* Task Table - Simplified */
.task-selector {
    width: 28px;
    height: 28px;
    border-radius: var(--border-radius-sm);
    border: 2px solid var(--gray-3);
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: var(--transition);
    position: relative;
}

.task-selector.checked {
    background: var(--success);
    border-color: var(--success);
    animation: checkPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.4);
    box-shadow: 0 0 15px rgba(16, 185, 129, 0.4);
}

@keyframes checkPop {
    0% { transform: scale(0.7); opacity: 0.5; }
    70% { transform: scale(1.3); }
    100% { transform: scale(1); opacity: 1; }
}

.task-selector.checked::after {
    content: "✓";
    color: white;
    font-weight: bold;
    font-size: 1rem;
}

.input-ultra {
    padding: 1rem 1.4rem;
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(59, 130, 246, 0.3);
    border-radius: var(--border-radius-sm);
    color: white;
    font-size: 1rem;
    transition: var(--transition);
    width: 100%;
    max-width: 160px;
    font-family: 'Inter', sans-serif;
    font-weight: 500;
}

.input-ultra:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.2);
    background: rgba(0, 0, 0, 0.5);
}

.time-display {
    font-weight: 700;
    color: var(--success);
    font-size: 1.3rem;
    font-family: 'Montserrat', sans-serif;
    background: rgba(16, 185, 129, 0.1);
    padding: 0.8rem 1.2rem;
    border-radius: var(--border-radius-sm);
    display: inline-block;
}

/* Simplified Task Description */
.task-description-simple {
    font-weight: 600;
    font-size: 1.05rem;
    margin-bottom: 4px;
    color: var(--light);
}

.category-badge {
    font-size: 0.85rem;
    color: var(--gray-4);
    background: rgba(255,255,255,0.05);
    padding: 4px 12px;
    border-radius: 20px;
    border: 1px solid rgba(255,255,255,0.1);
    display: inline-block;
}

/* Task Actions - Only Delete Button */
.task-actions {
    display: flex;
    gap: 10px;
}

.btn-delete-task {
    background: linear-gradient(145deg, var(--danger), #dc2626);
    color: white;
    border: none;
    padding: 0.6rem 1.2rem;
    border-radius: var(--border-radius-sm);
    cursor: pointer;
    transition: var(--transition);
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.btn-delete-task:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(239, 68, 68, 0.4);
}

/* Attendance Table */
.member-avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1.2rem;
    margin-right: 1.4rem;
    background: linear-gradient(145deg, var(--primary), var(--accent));
    color: white;
    font-family: 'Montserrat', sans-serif;
    box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
}

.member-info {
    display: flex;
    align-items: center;
}

.status-badge {
    padding: 0.8rem 1.6rem;
    border-radius: var(--border-radius-md);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: var(--transition);
    border: 2px solid transparent;
    text-align: center;
    min-width: 140px;
    display: inline-block;
    font-family: 'Inter', sans-serif;
}

.status-badge.present {
    background: rgba(16, 185, 129, 0.15);
    color: var(--success);
    border-color: rgba(16, 185, 129, 0.3);
}

.status-badge.present:hover {
    background: rgba(16, 185, 129, 0.25);
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(16, 185, 129, 0.3);
}

.status-badge.absent {
    background: rgba(239, 68, 68, 0.15);
    color: var(--danger);
    border-color: rgba(239, 68, 68, 0.3);
}

.status-badge.absent:hover {
    background: rgba(239, 68, 68, 0.25);
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(239, 68, 68, 0.3);
}

.status-badge.select {
    background: rgba(255, 255, 255, 0.06);
    color: var(--gray-4);
    border-color: rgba(255, 255, 255, 0.1);
}

.status-badge.select:hover {
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-3px);
}

/* Right Panel - Team Attendance */
.right-panel {
    display: flex;
    flex-direction: column;
    gap: 3rem;
}

.team-summary {
    background: linear-gradient(145deg, var(--dark-blue-1), rgba(0, 24, 69, 0.8));
    backdrop-filter: blur(40px);
    border-radius: var(--border-radius-xl);
    padding: 2.5rem;
    border: 1px solid rgba(37, 99, 235, 0.2);
}

.team-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
    margin-top: 2rem;
}

.team-stat {
    text-align: center;
    padding: 1.8rem;
    background: rgba(0, 0, 0, 0.2);
    border-radius: var(--border-radius-lg);
    transition: var(--transition);
    border: 1px solid transparent;
    position: relative;
    overflow: hidden;
}

.team-stat::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, var(--primary), var(--secondary));
}

.team-stat:hover {
    background: rgba(0, 0, 0, 0.3);
    transform: translateY(-10px);
    border-color: var(--primary);
    box-shadow: var(--shadow-md);
}

.team-stat-value {
    font-size: 2.5rem;
    font-weight: 800;
    color: var(--secondary);
    margin-bottom: 0.8rem;
    font-family: 'Montserrat', sans-serif;
    text-shadow: 0 2px 10px rgba(6, 182, 212, 0.3);
}

.team-stat-label {
    font-size: 1rem;
    color: var(--gray-4);
    font-weight: 500;
}

/* Chart Container */
.chart-container {
    margin-top: 2rem;
    padding: 2rem;
    background: linear-gradient(145deg, var(--dark-blue-1), rgba(0, 24, 69, 0.8));
    backdrop-filter: blur(40px);
    border-radius: var(--border-radius-xl);
    border: 1px solid rgba(37, 99, 235, 0.2);
    box-shadow: var(--shadow-md);
}

.chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.chart-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--light);
    font-family: 'Montserrat', sans-serif;
}

.chart-controls {
    display: flex;
    gap: 1rem;
}

.chart-btn {
    padding: 0.6rem 1.2rem;
    border-radius: var(--border-radius-sm);
    background: rgba(37, 99, 235, 0.1);
    border: 1px solid rgba(37, 99, 235, 0.3);
    color: var(--light);
    cursor: pointer;
    transition: var(--transition);
    font-size: 0.9rem;
    font-weight: 500;
}

.chart-btn:hover {
    background: rgba(37, 99, 235, 0.2);
    transform: translateY(-2px);
}

.chart-btn.active {
    background: var(--primary);
    color: white;
    box-shadow: 0 0 15px rgba(37, 99, 235, 0.4);
}

.chart-wrapper {
    position: relative;
    height: 300px;
    width: 100%;
}

/* Footer */
.footer {
    text-align: center;
    padding: 3rem 4rem;
    color: var(--gray-4);
    font-size: 0.95rem;
    border-top: 1px solid rgba(37, 99, 235, 0.2);
    margin-top: 4rem;
    background: linear-gradient(180deg, rgba(0, 18, 51, 0.8) 0%, rgba(0, 0, 0, 0.9) 100%);
    backdrop-filter: blur(30px);
}

.footer-content {
    max-width: 2000px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 2.5rem;
}

.footer-links {
    display: flex;
    gap: 3rem;
}

.footer-links a {
    color: var(--gray-4);
    text-decoration: none;
    transition: var(--transition);
    display: flex;
    align-items: center;
    gap: 0.8rem;
    font-weight: 500;
    font-size: 0.95rem;
}

.footer-links a:hover {
    color: var(--secondary);
    transform: translateY(-3px);
}

/* Toast Notification */
.toast-container {
    position: fixed;
    top: 140px;
    right: 40px;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
}

.toast {
    background: linear-gradient(145deg, rgba(0, 18, 51, 0.95), rgba(0, 0, 0, 0.95));
    backdrop-filter: blur(40px);
    border-radius: var(--border-radius-lg);
    padding: 1.6rem 2rem;
    border-left: 6px solid var(--primary);
    box-shadow: var(--shadow-3d);
    display: flex;
    align-items: center;
    gap: 1.5rem;
    transform: translateX(600px);
    transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
    margin-bottom: 1.2rem;
    min-width: 400px;
    max-width: 450px;
    border: 1px solid rgba(37, 99, 235, 0.2);
}

.toast.show {
    transform: translateX(0);
}

.toast-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
}

.toast.success .toast-icon {
    background: rgba(16, 185, 129, 0.2);
    color: var(--success);
}

.toast.error .toast-icon {
    background: rgba(239, 68, 68, 0.2);
    color: var(--danger);
}

.toast.warning .toast-icon {
    background: rgba(245, 158, 11, 0.2);
    color: var(--warning);
}

.toast.info .toast-icon {
    background: rgba(37, 99, 235, 0.2);
    color: var(--primary);
}

.toast-content {
    flex: 1;
}

.toast-title {
    font-weight: 700;
    margin-bottom: 0.4rem;
    font-size: 1.1rem;
    font-family: 'Montserrat', sans-serif;
}

.toast-message {
    font-size: 0.95rem;
    color: var(--gray-4);
    line-height: 1.5;
}

.toast-close {
    background: none;
    border: none;
    color: var(--gray-4);
    cursor: pointer;
    font-size: 1.3rem;
    transition: var(--transition);
    padding: 0.6rem;
    border-radius: 8px;
}

.toast-close:hover {
    color: var(--light);
    background: rgba(255, 255, 255, 0.1);
}

/* Loading Animation */
.loading {
    display: inline-block;
    width: 24px;
    height: 24px;
    border: 3px solid rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    border-top-color: var(--primary);
    animation: spin 1s ease-in-out infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

/* Empty States */
.empty-state {
    text-align: center;
    padding: 5rem 2rem;
    color: var(--gray-4);
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.empty-state i {
    font-size: 4rem;
    margin-bottom: 2rem;
    opacity: 0.3;
    color: var(--primary);
}

.empty-state h3 {
    font-size: 1.8rem;
    margin-bottom: 1.2rem;
    color: var(--light);
    font-family: 'Montserrat', sans-serif;
}

.empty-state p {
    max-width: 500px;
    margin: 0 auto;
    line-height: 1.8;
    font-size: 1.1rem;
}

/* Responsive */
@media (max-width: 1800px) {
    .header-container {
        flex-direction: column;
        gap: 2rem;
        align-items: flex-start;
    }
    
    .controls-container {
        width: 100%;
        justify-content: space-between;
    }
    
    .main-container {
        padding: 0 3rem;
    }
    
    .dashboard-layout {
        gap: 2.5rem;
    }
    
    .panel-header {
        flex-direction: column;
        gap: 2rem;
        align-items: flex-start;
    }
    
    .action-buttons {
        width: 100%;
        flex-wrap: wrap;
    }
    
    .btn {
        flex: 1;
        min-width: 180px;
        justify-content: center;
    }
}

@media (max-width: 1024px) {
    .header {
        padding: 1.2rem 2rem;
    }
    
    .main-container {
        padding: 0 2rem;
    }
    
    .stats-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .team-stats {
        grid-template-columns: 1fr;
    }
    
    .footer-content {
        flex-direction: column;
        text-align: center;
        gap: 2rem;
    }
    
    .footer-links {
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .toast-container {
        left: 2rem;
        right: 2rem;
        top: 120px;
    }
    
    .toast {
        min-width: auto;
        width: 100%;
    }
    
    .chart-container {
        padding: 1.5rem;
    }
}

@media (max-width: 768px) {
    .header {
        padding: 1rem 1.5rem;
    }
    
    .main-container {
        padding: 0 1.5rem;
    }
    
    .logo-text h1 {
        font-size: 1.8rem;
    }
    
    .month-selector {
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
    }
    
    #monthPicker {
        width: 100%;
    }
    
    .btn {
        padding: 0.9rem 1.5rem;
        font-size: 0.9rem;
    }
    
    .stat-value {
        font-size: 2.5rem;
    }
    
    .chart-wrapper {
        height: 250px;
    }
}

/* ======== COMPACT + SIDE BY SIDE PATCH ======== */
body { zoom: 0.9; }

.dashboard-layout{
    display:grid !important;
    grid-template-columns: 3fr 1fr !important;
    gap: 16px !important;
}

.modern-table th,
.modern-table td{
    padding: 0.8rem 0.9rem !important;
    font-size: 0.85rem !important;
}

.modern-table{
    min-width: 100% !important;
}

.panel-header{
    padding: 1.2rem !important;
}

@media (max-width: 900px){
    .dashboard-layout{
        grid-template-columns: 1fr !important;
    }
}

/* ===== TASK ALLOCATION – USER FRIENDLY FULL VIEW ===== */
body{ zoom:0.85; }

.dashboard-layout{
    align-items: stretch !important;
}

.panel:first-child{
    height: calc(100vh - 140px) !important;
}

.panel:first-child .table-wrapper{
    max-height: 100% !important;
    overflow-y: auto !important;
    padding: 6px !important;
}

.panel:first-child table{
    font-size: 11px !important;
}

.panel:first-child th,
.panel:first-child td{
    padding: 5px 6px !important;
    line-height: 1.2 !important;
}

.panel:first-child input,
.panel:first-child select{
    height: 24px !important;
    font-size: 11px !important;
    padding: 2px 4px !important;
}

.panel-header{
    padding: 8px 10px !important;
}

.panel-header h3{
    font-size: 13px !important;
}

.panel:first-child th{
    position: sticky;
    top: 0;
    z-index: 10;
}

@media(max-width:900px){
    body{ zoom:1; }
    .panel:first-child{ height:auto !important; }
}