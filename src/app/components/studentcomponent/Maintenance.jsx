export default function Maintenance() {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #f8f9fa, #e9ecef)',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{
          background: 'white',
          padding: '2.5rem',
          borderRadius: '1rem',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
          maxWidth: '32rem',
          width: '90%',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '4rem',
            marginBottom: '1rem'
          }}>
            🛠️
          </div>
          
          <h1 style={{
            color: '#2563eb',
            fontSize: '1.875rem',
            marginBottom: '1rem'
          }}>
            System Maintenance
          </h1>
          
          <p style={{
            color: '#4b5563',
            fontSize: '1.125rem',
            marginBottom: '1.5rem',
            lineHeight: '1.75'
          }}>
            We are currently performing scheduled maintenance to improve your experience.
            We will be back shortly!
          </p>
          
          <div style={{
            borderTop: '1px solid #e5e7eb',
            paddingTop: '1.5rem',
            marginTop: '1.5rem'
          }}>
            {/* <p style={{
              color: '#6b7280',
              fontSize: '0.875rem',
              marginBottom: '0.5rem'
            }}>
              ⏱️ Expected Duration: 2 hours
            </p> */}
            <p style={{
              color: '#6b7280',
              fontSize: '0.875rem'
            }}>
              📧 Contact: support@acadally.com
            </p>
          </div>
        </div>
      </div>
    );
  }