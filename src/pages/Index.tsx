import DashboardSidebar from "@/components/DashboardSidebar";
import TopSearchBar from "@/components/TopSearchBar";
import BookCard from "@/components/BookCard";
import bookstoreBanner from "@/assets/bookstore-banner.jpg";

import bookGatsby from "@/assets/book-gatsby.jpg";
import book1984 from "@/assets/book-1984.jpg";
import bookMockingbird from "@/assets/book-mockingbird.jpg";
import bookPride from "@/assets/book-pride.jpg";
import bookHobbit from "@/assets/book-hobbit.jpg";
import bookDune from "@/assets/book-dune.jpg";
import bookAlchemist from "@/assets/book-alchemist.jpg";
import bookBrave from "@/assets/book-brave.jpg";

const books = [
  { cover: bookGatsby, title: "The Great Gatsby", author: "F. Scott Fitzgerald", rating: 4 },
  { cover: book1984, title: "1984", author: "George Orwell", rating: 5 },
  { cover: bookMockingbird, title: "To Kill a Mockingbird", author: "Harper Lee", rating: 5 },
  { cover: bookPride, title: "Pride and Prejudice", author: "Jane Austen", rating: 4 },
  { cover: bookHobbit, title: "The Hobbit", author: "J.R.R. Tolkien", rating: 5 },
  { cover: bookDune, title: "Dune", author: "Frank Herbert", rating: 4 },
  { cover: bookAlchemist, title: "The Alchemist", author: "Paulo Coelho", rating: 4 },
  { cover: bookBrave, title: "Brave New World", author: "Aldous Huxley", rating: 3 },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="lg:ml-[272px]">
        <TopSearchBar />
        <main className="p-6">
          {/* Banner */}
          <div className="relative rounded-2xl overflow-hidden mb-8 h-44">
            <img
              src={bookstoreBanner}
              alt="Bookstore"
              width={1280}
              height={512}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-foreground/30" />
            <div className="absolute inset-0 flex flex-col justify-center px-8">
              <h1 className="text-3xl font-bold text-primary-foreground font-serif drop-shadow-lg">
                For You
              </h1>
              <p className="text-sm text-primary-foreground/80 mt-1 drop-shadow">
                Recommended based on your reading history
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-5">
            {books.map((book) => (
              <BookCard key={book.title} {...book} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
