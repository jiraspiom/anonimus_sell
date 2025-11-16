
import React from 'react';
import { SYSTEM_ARCHITECTURE } from './constants';
import { CategoryCard } from './components/CategoryCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-slate-900 to-gray-900 p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10 md:mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-500">
            Arquitetura de Sistema
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Uma visualização detalhada dos componentes e funcionalidades que compõem a plataforma.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {SYSTEM_ARCHITECTURE.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </main>
        
        <footer className="text-center mt-16 text-slate-500 text-sm">
            <p>Visualizador de Arquitetura &copy; 2024</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
