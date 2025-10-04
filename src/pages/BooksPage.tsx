import { useEffect, useState } from 'react';
import { supabase, type Book } from '../lib/supabase';
import { BookOpen, ExternalLink } from 'lucide-react';

type BooksPageProps = {
  onNavigate: (page: string) => void;
};

export default function BooksPage({ onNavigate }: BooksPageProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('order_position', { ascending: true });

      if (error) throw error;
      setBooks(data || []);
    } catch (error) {
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bege py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <BookOpen className="text-dourado" size={48} />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading text-vinho mb-4">
            Livros
          </h1>
          <div className="h-1 w-24 bg-dourado mx-auto"></div>
        </div>

        {loading ? (
          <div className="text-center font-body text-vinho">Carregando...</div>
        ) : books.length > 0 ? (
          <div className="space-y-16">
            {books.map((book) => (
              <article
                key={book.id}
                className="bg-white rounded-lg overflow-hidden shadow-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 p-8 flex items-center justify-center bg-gradient-to-br from-vinho to-dourado">
                    {book.cover_url ? (
                      <img
                        src={book.cover_url}
                        alt={book.title}
                        className="max-h-96 rounded-lg shadow-2xl"
                      />
                    ) : (
                      <div className="aspect-[3/4] w-64 bg-white/10 rounded-lg flex items-center justify-center">
                        <BookOpen className="text-bege" size={80} />
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-2 p-8">
                    <h2 className="text-3xl font-heading text-vinho mb-4">
                      {book.title}
                    </h2>

                    {book.published_year && (
                      <p className="text-gray-600 font-body mb-4">Publicado em {book.published_year}</p>
                    )}

                    <div className="h-px bg-dourado mb-6"></div>

                    <p className="text-gray-700 font-body mb-6 leading-relaxed text-lg">
                      {book.description}
                    </p>

                    {book.full_description && (
                      <div className="mb-6">
                        {book.full_description.split('\n').map((paragraph, index) => (
                          <p key={index} className="text-gray-700 font-body mb-4 leading-relaxed">
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    )}

                    {book.purchase_links && Object.keys(book.purchase_links).length > 0 && (
                      <div>
                        <h3 className="text-lg font-body font-semibold text-vinho mb-4">
                          Onde comprar:
                        </h3>
                        <div className="flex flex-wrap gap-4">
                          {Object.entries(book.purchase_links).map(([platform, url]) => (
                            <a
                              key={platform}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center px-6 py-3 bg-dourado text-white font-body font-semibold rounded-lg hover:bg-vinho transition-all transform hover:scale-105"
                            >
                              {platform}
                              <ExternalLink size={16} className="ml-2" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-lg p-12 shadow-lg">
            <p className="text-vinho font-body text-lg">Nenhum livro cadastrado ainda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
