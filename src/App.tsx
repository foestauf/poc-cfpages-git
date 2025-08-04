import './App.css';

const App = () => {
  // Environment detection based on URL or environment variables
  const getEnvironment = () => {
    const hostname = window.location.hostname;
    
    if (hostname.includes('pages.dev')) {
      if (hostname.includes('staging') || hostname.includes('development')) {
        return 'staging';
      }
      if (hostname.match(/^[a-f0-9]{8}-/)) {
        return 'preview';
      }
      return 'production';
    }
    
    return 'local';
  };

  const environment = getEnvironment();
  
  const getEnvironmentColor = () => {
    switch (environment) {
      case 'production': return '#10b981'; // green
      case 'staging': return '#f59e0b'; // amber  
      case 'preview': return '#8b5cf6'; // purple
      default: return '#6b7280'; // gray
    }
  };

  const getEnvironmentLabel = () => {
    switch (environment) {
      case 'production': return 'Production (main branch)';
      case 'staging': return 'Staging (development branch)';
      case 'preview': return 'PR Preview';
      default: return 'Local Development';
    }
  };

  return (
    <div className="content">
      <div 
        className="environment-badge"
        style={{
          backgroundColor: getEnvironmentColor(),
          color: 'white',
          padding: '8px 16px',
          borderRadius: '20px',
          display: 'inline-block',
          marginBottom: '20px',
          fontSize: '14px',
          fontWeight: 'bold'
        }}
      >
        {getEnvironmentLabel()}
      </div>
      
      <h1>Cloudflare Pages Git Integration POC</h1>
      <p>This demonstrates different deployment environments:</p>
      
      {environment === 'production' && (
        <div style={{ 
          backgroundColor: '#f0fdf4', 
          border: '1px solid #10b981',
          borderRadius: '8px',
          padding: '16px',
          margin: '20px 0',
        }}>
          <h3 style={{ margin: '0 0 8px 0', color: '#065f46' }}>✅ Production Environment</h3>
          <p style={{ margin: 0, color: '#065f46' }}>
            This is the production environment, deployed from the main branch.
            This represents the live version of your application.
          </p>
        </div>
      )}
      
      <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '20px auto' }}>
        <li><strong>Production:</strong> Deployed from main branch</li>
        <li><strong>Staging:</strong> Deployed from development branch</li>
        <li><strong>PR Preview:</strong> Deployed from pull request branches</li>
      </ul>
      
      <div style={{ marginTop: '30px', fontSize: '14px', color: '#666' }}>
        <p>Current URL: <code>{window.location.href}</code></p>
      </div>
    </div>
  );
};

export default App;
