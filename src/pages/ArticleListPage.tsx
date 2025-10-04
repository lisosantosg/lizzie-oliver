import { useEffect, useState } from 'react';
import { supabase, type Article } from '../lib/supabase';
import { Calendar, PenTool, BookHeart } from 'lucide-react';

type ArticleListPageProps = {
  category: 'minhas-palavras' | 'sobre-escrita';
  onNavigate: (page: string) => void;
};

export default function ArticleListPage({ category, onNavigate }: ArticleListPageProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const pageConfig = {
    'minhas-palavras': {
      title: 'Em Minhas Palavras',
      description: 'Reflexões e escritos pessoais de Lizzie Oliver.',
      icon: BookHeart,
    },
    'sobre-escrita': {
      title: 'Sobre Escrita',
      description: 'Artigos e inspirações sobre a arte de escrever.',
      icon: PenTool,
    },
  };

  const config = pageConfig[category];
  const Icon = config.icon;

  useEffect(() => {
    loadArticles();
  }, [category]);

  const loadArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('category', category)
        .order('published_at', { ascending: false });

      if (error) throw error;
      setArticles(data || []);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-bege py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Icon className="text-dourado" size={48} />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading text-vinho mb-4">
            {config.title}
          </h1>
          <p className="text-lg font-body text-gray-700 mb-6">{config.description}</p>
          <div className="h-1 w-24 bg-dourado mx-auto"></div>
        </div>

        {loading ? (
          <div className="text-center font-body text-vinho">Carregando...</div>
        ) : articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                {item.image_url && (
                  <div className="h-56 bg-cinza overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center text-sm font-body text-gray-600 mb-3">
                    <Calendar size={16} className="mr-2" />
                    <time>{formatDate(item.published_at)}</time>
                  </div>
                  <h2 className="text-xl font-heading text-vinho mb-3 line-clamp-2">
                    {item.title}
                  </h2>
                  <p className="text-gray-700 font-body mb-4 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                  <button
                    onClick={() => onNavigate(`/${category}/${item.slug}`)}
                    className="text-dourado font-body font-semibold hover:text-vinho transition-colors"
                  >
                    Ler mais →
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-lg p-12 shadow-lg">
            <p className="text-vinho font-body text-lg">Nenhum artigo publicado ainda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
