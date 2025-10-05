import './App.css';

function App() {
  return (
    <div className="app-container">
      <aside className="sidebar">
      <img src="/src/assets/CodeVault.png" alt="CodeVault" className="logo-img" />

        <div className="nav-buttons">
          <button className="active">Home</button>
          <button>Folders</button>
          <button>Projects</button>
        </div>

        <div className="sidebar-bottom">
          <button>🎧 Support</button>
          <button>⚙️ Settings</button>
        </div>
      </aside>

      <main className="main-content">
        <div className="search-bar">
          <input type="text" placeholder="🔍 Search" />
          <div className="icons">
            <span>🔔</span>
            <span>👤</span>
          </div>
        </div>

        <div className="top-section">
          <div className="upload-card">
            <h3>Lorem Ipsum</h3>
            <p>Lorem ipsum Lorem ipsum Lorem ipsum</p>
            <button>Upload</button>
          </div>

          <div className="user-card">
            <div className="user-header">
              <div className="user-icon">👤</div>
              <h3 className="user-name">User Name</h3>
            </div>

            <div className="progress-card">
              <p>October 21, 2025 — Python Code</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '67%' }}></div>
              </div>
            </div>

            <div className="progress-card">
              <p>October 23, 2025 — Java Code</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '67%' }}></div>
              </div>
            </div>

            <div className="progress-card">
              <p>October 25, 2025 — Python Code</p>
              <div className="progress-bar">
                <div className="progress" style={{ width: '67%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="recent-section">
          <h3>Recently Opened</h3>
          <div className="folder-list">
            <div className="folder-item">
              <div className="folder-icon">📁</div>
              <p>Java</p>
            </div>

            <div className="folder-item">
              <div className="folder-icon">📁</div>
              <p>Python</p>
            </div>

            <div className="folder-item">
              <div className="folder-icon">📁</div>
              <p>C#</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
