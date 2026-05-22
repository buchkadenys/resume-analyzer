import { useState } from "react";

const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  * { font-family: 'Inter', sans-serif !important; }
  textarea::placeholder { color: rgba(255,255,255,0.3) !important; }
  .analyze-btn:hover { transform: scale(1.03); }
`;
document.head.appendChild(style);

function renderLine(line, i) {
  const clean = line.replace(/^####\s/, '').replace(/^###\s/, '').replace(/^##\s/, '').replace(/^#\s/, '');
  const parts = clean.split(/\*\*(.*?)\*\*/g).map((part, j) =>
    j % 2 === 1 ? <strong key={j}>{part}</strong> : part
  );
  if (line.startsWith('#### ')) return <h4 key={i} style={{marginTop: '8px', color: '#1a1a2e'}}>{parts}</h4>;
  if (line.startsWith('### ')) return <h3 key={i} style={{marginTop: '16px', color: '#1a1a2e'}}>{parts}</h3>;
  if (line.startsWith('## ')) return <h2 key={i} style={{marginTop: '24px', color: '#16213e'}}>{parts}</h2>;
  return <p key={i} style={{margin: '6px 0', color: '#333', lineHeight: '1.6'}}>{parts}</p>;
}

function App() {
  const [resume, setResume] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    setLoading(true);
    setResult("");
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.REACT_APP_CLAUDE_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5",
        max_tokens: 1024,
        messages: [{
          role: "user",
          content: `Analyze this resume against the job description. Give specific feedback on: 1) Match percentage 2) Missing keywords 3) What to improve.
Resume: ${resume}
Job Description: ${jobDesc}`
        }]
      })
    });
    const data = await response.json();
    if (data.content) {
      setResult(data.content[0].text);
    } else {
      setResult(JSON.stringify(data));
    }
    setLoading(false);
  };

  return (
    <div style={{minHeight: '100vh', background: '#0f0c29'}}>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
        padding: '60px 20px 50px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background photo */}
<div style={{
  position: 'absolute',
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundImage: 'url(https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1600&q=80)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  opacity: 0.15,
  pointerEvents: 'none'
}} />

        <div style={{
          display: 'inline-block',
          background: 'rgba(102,126,234,0.2)',
          border: '1px solid rgba(102,126,234,0.4)',
          borderRadius: '50px',
          padding: '8px 24px',
          color: '#a78bfa',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '24px',
          letterSpacing: '0.5px'
        }}>
          🇨🇦 &nbsp; MADE FOR NEW CANADIANS
        </div>

        <div style={{
  display: 'inline-block',
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '12px',
  padding: '10px 24px',
  color: 'rgba(255,255,255,0.6)',
  fontSize: '14px',
  marginBottom: '24px',
  letterSpacing: '1px'
}}>
  🇨🇦 Toronto &nbsp;•&nbsp; Vancouver &nbsp;•&nbsp; Calgary &nbsp;•&nbsp; Saskatoon
</div>

        <h1 style={{
          color: 'white',
          fontSize: '52px',
          margin: '0 0 16px 0',
          fontWeight: '800',
          lineHeight: 1.15
        }}>
          Land Your First<br/>
          <span style={{
            background: 'linear-gradient(135deg, #667eea, #f093fb)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Canadian Job</span>
        </h1>

        <p style={{
          color: 'rgba(255,255,255,0.65)',
          fontSize: '18px',
          maxWidth: '560px',
          margin: '0 auto 16px',
          lineHeight: 1.6
        }}>
          Your international experience is valuable.<br/>
          Let AI help you present it the <strong style={{color: 'white'}}>Canadian way</strong>.
        </p>

        {/* Stats */}
        <div style={{display: 'flex', justifyContent: 'center', gap: '50px', marginTop: '48px', flexWrap: 'wrap'}}>
          {[
            {num: '400K+', label: 'New immigrants/year', icon: '🌍'},
            {num: '72%', label: 'Resumes filtered by ATS', icon: '🤖'},
            {num: '10 sec', label: 'Get your analysis', icon: '⚡'},
            {num: 'Free', label: 'To try right now', icon: '🎁'}
          ].map((s, i) => (
            <div key={i} style={{textAlign: 'center'}}>
              <div style={{fontSize: '20px', marginBottom: '4px'}}>{s.icon}</div>
              <div style={{color: 'white', fontSize: '26px', fontWeight: '800'}}>{s.num}</div>
              <div style={{color: 'rgba(255,255,255,0.45)', fontSize: '12px', marginTop: '2px'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* What is ATS banner */}
      <div style={{
        background: 'rgba(102,126,234,0.1)',
        borderTop: '1px solid rgba(102,126,234,0.2)',
        borderBottom: '1px solid rgba(102,126,234,0.2)',
        padding: '20px',
        textAlign: 'center'
      }}>
        <p style={{color: 'rgba(255,255,255,0.7)', margin: 0, fontSize: '14px'}}>
          💡 <strong style={{color: 'white'}}>What is ATS?</strong> Applicant Tracking System — software that automatically filters resumes before a human ever sees them. Most Canadian companies use it.
        </p>
      </div>

      {/* How it works */}
      <div style={{padding: '50px 20px', textAlign: 'center'}}>
        <h2 style={{color: 'white', fontSize: '28px', marginBottom: '8px'}}>How it works</h2>
        <p style={{color: 'rgba(255,255,255,0.4)', marginBottom: '40px', fontSize: '15px'}}>Three simple steps to a better resume</p>
        <div style={{display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', maxWidth: '700px', margin: '0 auto'}}>
          {[
            {icon: '📋', step: '1', title: 'Paste Resume', desc: 'Copy your current resume text'},
            {icon: '💼', step: '2', title: 'Paste Job Post', desc: 'Copy the job description from Indeed'},
            {icon: '🤖', step: '3', title: 'Get AI Feedback', desc: 'See match %, missing keywords & tips'}
          ].map((item, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              padding: '28px 24px',
              width: '180px'
            }}>
              <div style={{fontSize: '36px', marginBottom: '12px'}}>{item.icon}</div>
              <div style={{
                background: 'linear-gradient(135deg, #667eea, #f093fb)',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '13px',
                fontWeight: 'bold',
                margin: '0 auto 10px'
              }}>{item.step}</div>
              <div style={{color: 'white', fontWeight: '600', fontSize: '15px', marginBottom: '6px'}}>{item.title}</div>
              <div style={{color: 'rgba(255,255,255,0.4)', fontSize: '12px', lineHeight: 1.5}}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Tool */}
      <div style={{maxWidth: '980px', margin: '0 auto', padding: '0 20px 60px'}}>

        <h2 style={{color: 'white', textAlign: 'center', fontSize: '28px', marginBottom: '8px'}}>
          🔍 Analyze Your Resume
        </h2>
        <p style={{color: 'rgba(255,255,255,0.4)', textAlign: 'center', marginBottom: '32px', fontSize: '15px'}}>
          Paste your resume and the job description below
        </p>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px'}}>
          {/* Resume */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '24px'
          }}>
            <h3 style={{margin: '0 0 6px 0', color: 'white', fontSize: '16px'}}>📄 Your Resume</h3>
            <p style={{color: 'rgba(255,255,255,0.4)', fontSize: '12px', margin: '0 0 12px'}}>Copy-paste the full text of your resume</p>
            <textarea
              rows={13}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                fontSize: '13px',
                color: 'white',
                resize: 'vertical',
                outline: 'none',
                boxSizing: 'border-box',
                lineHeight: '1.6'
              }}
              placeholder="Paste your resume here..."
              value={resume}
              onChange={(e) => setResume(e.target.value)}
            />
          </div>

          {/* Job Description */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
            padding: '24px'
          }}>
            <h3 style={{margin: '0 0 6px 0', color: 'white', fontSize: '16px'}}>💼 Job Description</h3>
            <p style={{color: 'rgba(255,255,255,0.4)', fontSize: '12px', margin: '0 0 12px'}}>Copy-paste from Indeed, LinkedIn, etc.</p>
            <textarea
              rows={13}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                fontSize: '13px',
                color: 'white',
                resize: 'vertical',
                outline: 'none',
                boxSizing: 'border-box',
                lineHeight: '1.6'
              }}
              placeholder="Paste the job description here..."
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
            />
          </div>
        </div>

        {/* Button */}
        <div style={{textAlign: 'center', marginBottom: '36px'}}>
          <button
            className="analyze-btn"
            onClick={analyze}
            disabled={loading}
            style={{
              background: loading ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #667eea, #f093fb)',
              color: 'white',
              border: 'none',
              padding: '18px 60px',
              fontSize: '18px',
              borderRadius: '50px',
              cursor: loading ? 'default' : 'pointer',
              boxShadow: loading ? 'none' : '0 8px 40px rgba(102,126,234,0.5)',
              fontWeight: '700',
              transition: 'all 0.3s',
              letterSpacing: '0.3px'
            }}
          >
            {loading ? "⏳ Analyzing your resume..." : "✨ Analyze My Resume — It's Free"}
          </button>
          <p style={{color: 'rgba(255,255,255,0.3)', fontSize: '12px', marginTop: '10px'}}>
            🔒 Your data is not stored or shared
          </p>
        </div>

        {/* Result */}
        {result && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '36px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)'
          }}>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', borderBottom: '2px solid #f0f0f0', paddingBottom: '16px'}}>
              <span style={{fontSize: '28px'}}>📊</span>
              <h3 style={{margin: 0, color: '#1a1a2e', fontSize: '22px'}}>Analysis Result</h3>
            </div>
            {result.split('\n').map((line, i) => renderLine(line, i))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '32px 20px',
        textAlign: 'center'
      }}>
        <div style={{fontSize: '28px', marginBottom: '8px'}}>🧳✈️🇨🇦</div>
        <p style={{color: 'rgba(255,255,255,0.25)', fontSize: '13px', margin: 0}}>
          Built with ❤️ for immigrants in Canada • Powered by Claude AI
        </p>
      </div>

    </div>
  );
}

export default App;