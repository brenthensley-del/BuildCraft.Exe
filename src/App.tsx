import { useState } from 'react';
import { builds, Build } from './data/builds';
import Menu from './components/Menu';
import BuildDetail from './components/BuildDetail';

function App() {
  const [selectedBuild, setSelectedBuild] = useState<Build | null>(null);

  return (
    <div className="min-h-screen relative">
      {/* Minecraft Block Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://image.qwenlm.ai/generated-images/4e311491-6215-430c-9b94-ea7353e5851b/_result.png')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/85 via-gray-900/70 to-gray-900/95"></div>
        {/* Pixel grid overlay for Minecraft feel */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 15px, rgba(255,255,255,0.1) 15px, rgba(255,255,255,0.1) 16px),
                           repeating-linear-gradient(90deg, transparent, transparent 15px, rgba(255,255,255,0.1) 15px, rgba(255,255,255,0.1) 16px)`
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {selectedBuild ? (
          <BuildDetail build={selectedBuild} onBack={() => setSelectedBuild(null)} />
        ) : (
          <Menu builds={builds} onSelectBuild={setSelectedBuild} />
        )}
      </div>
    </div>
  );
}

export default App;
