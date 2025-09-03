
import React from 'react';

const AuroraBackground: React.FC = () => {
  return (
    <div className="aurora-background fixed top-0 left-0 w-full h-full overflow-hidden">
      <div className="gradient-blob absolute rounded-full filter blur-2xl opacity-0 w-[400px] h-[400px] top-[10%] left-[15%] bg-[var(--pink-light)]" style={{ animationDelay: '0s' }}></div>
      <div className="gradient-blob absolute rounded-full filter blur-2xl opacity-0 w-[450px] h-[450px] top-[50%] left-[70%] bg-[var(--purple-light)]" style={{ animationDelay: '5s' }}></div>
      <div className="gradient-blob absolute rounded-full filter blur-2xl opacity-0 w-[350px] h-[350px] top-[80%] left-[30%] bg-[var(--blue-light)]" style={{ animationDelay: '10s' }}></div>
      <div className="gradient-blob absolute rounded-full filter blur-2xl opacity-0 w-[500px] h-[500px] top-[20%] left-[80%] bg-[var(--gold-light)]" style={{ animationDelay: '15s' }}></div>
      <div className="gradient-blob absolute rounded-full filter blur-2xl opacity-0 w-[300px] h-[300px] top-[70%] left-[5%] bg-[var(--pink-light)]" style={{ animationDelay: '20s' }}></div>
    </div>
  );
};

export default AuroraBackground;
