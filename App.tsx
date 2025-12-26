
import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import MarkdownRenderer from './components/MarkdownRenderer';
import { searchMedicinePrices } from './services/geminiService';
import { MedicineSearchState } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<MedicineSearchState>({
    loading: false,
    result: null,
    error: null,
    query: '',
  });

  const handleSearch = async (query: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null, query }));
    try {
      const result = await searchMedicinePrices(query);
      setState((prev) => ({ ...prev, loading: false, result }));
    } catch (err: any) {
      setState((prev) => ({ 
        ...prev, 
        loading: false, 
        error: err.message || "Erro inesperado. Tente novamente." 
      }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-800 mb-2">
            Economize em Belo Horizonte
          </h2>
          <p className="text-slate-600 max-w-lg mx-auto">
            Pesquisamos em tempo real nas farmácias de BH para você encontrar o menor preço.
          </p>
        </div>

        <SearchBar onSearch={handleSearch} isLoading={state.loading} />

        {state.error && (
          <div className="max-w-2xl mx-auto bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg shadow-sm">
            <div className="flex items-center">
              <svg className="h-5 w-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <p className="text-red-700 font-medium">{state.error}</p>
            </div>
          </div>
        )}

        {state.loading && (
          <div className="max-w-2xl mx-auto text-center py-20">
            <div className="inline-block p-8 rounded-3xl bg-white shadow-xl">
              <div className="flex flex-col items-center">
                <div className="relative h-20 w-20">
                  <div className="absolute inset-0 border-4 border-blue-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-700">Comparando preços...</h3>
                <p className="mt-2 text-slate-500 text-sm">Acessando Araujo, Raia, Pacheco e outras...</p>
              </div>
            </div>
          </div>
        )}

        {state.result && !state.loading && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-blue-50 px-8 py-4 border-b border-blue-100 flex justify-between items-center">
                <h3 className="text-lg font-bold text-blue-900">
                  Resultados para: <span className="text-blue-600 uppercase tracking-wide">{state.query}</span>
                </h3>
                <span className="text-xs bg-white text-blue-600 px-3 py-1 rounded-full border border-blue-200 font-bold uppercase">
                  BH em tempo real
                </span>
              </div>
              
              <div className="p-8">
                <MarkdownRenderer content={state.result.text} />
              </div>
            </div>

            {state.result.sources.length > 0 && (
              <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-8">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Fontes da Pesquisa</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {state.result.sources.map((source, index) => (
                    source.web && (
                      <a 
                        key={index} 
                        href={source.web.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex items-center p-4 rounded-2xl border border-slate-100 hover:border-blue-300 hover:bg-blue-50 transition-all shadow-sm"
                      >
                        <div className="bg-slate-100 group-hover:bg-blue-100 p-2 rounded-lg mr-3 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 group-hover:text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </div>
                        <div className="flex-grow overflow-hidden">
                          <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-blue-700">
                            {source.web.title || "Link da Farmácia"}
                          </p>
                          <p className="text-xs text-slate-400 truncate">{source.web.uri}</p>
                        </div>
                      </a>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!state.result && !state.loading && (
          <div className="max-w-2xl mx-auto text-center mt-12 py-12 px-6 rounded-3xl bg-blue-50 border border-blue-100">
             <div className="mb-4 text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04custom 11.955 11.955 0 012.862 8.417 11.955 11.955 0 01-3.868 5.858 12.042 12.042 0 011.056 1.123L12 21.056l3.55-3.55a12.042 12.042 0 011.056-1.123 11.955 11.955 0 01-3.868-5.858 11.955 11.955 0 012.862-8.417z" />
                </svg>
             </div>
             <h3 className="text-xl font-bold text-blue-900 mb-2">Saúde em primeiro lugar</h3>
             <p className="text-blue-700 opacity-80">
               Consulte sempre seu médico. A automedicação pode ser perigosa. Use o FarmaBH apenas para encontrar melhores ofertas de produtos prescritos.
             </p>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-white py-12 px-4 mt-12">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h4 className="text-xl font-bold mb-4 text-blue-400">FarmaBH</h4>
            <p className="text-slate-400 text-sm">
              Sua ferramenta inteligente para comparação de preços em Belo Horizonte. Pesquisando nas principais redes para garantir o seu bolso.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Farmácias em BH</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>Drogaria Araujo</li>
              <li>Droga Raia</li>
              <li>Drogasil</li>
              <li>Pacheco</li>
              <li>Pague Menos</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Sobre</h4>
            <p className="text-slate-400 text-sm">
              Desenvolvido para ajudar mineiros a economizarem tempo e dinheiro em saúde.
            </p>
          </div>
        </div>
        <div className="container mx-auto border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} FarmaBH - Belo Horizonte, MG. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default App;
