import SearchBar from "@/components/SearchBar";
import ClassCard from "@/components/ClassCard";
import { getClasses } from "@/lib/actions";
import { BookOpen, Sparkles, Zap } from "lucide-react";

export default async function Home() {
  const classes = await getClasses();

  return (
    <main className="space-y-12 pb-20">
      {/* Hero Section */}
      <section className="text-center space-y-6 pt-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
          <Sparkles className="h-3 w-3" />
          The Ultimate Study Companion
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight balance">
          Study smarter, <span className="text-primary italic">not harder.</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto balance">
          Access high-quality study notes, previous year questions, and chapter-wise summaries for all major classes and streams.
        </p>
      </section>

      {/* Search Section */}
      <SearchBar />

      {/* Classes Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Pick Your Class</h2>
          </div>
          <p className="text-sm text-muted-foreground">Select a standard to see available subjects</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <ClassCard
              key={cls.id}
              id={cls.id}
              name={cls.name}
              streamsCount={cls.name === '11th' || cls.name === '12th' ? 3 : 1}
              notesCount={0} // To be updated
            />
          ))}
        </div>
      </section>

      {/* Features / Quick Access */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500/10 to-indigo-500/10 p-8 rounded-3xl border border-blue-500/10">
          <h3 className="text-xl font-bold mb-2">Science Notes</h3>
          <p className="text-sm text-muted-foreground mb-4">Physics, Chemistry, Maths, and Biology summaries.</p>
          <button className="text-sm font-bold text-primary hover:underline">Explore Science &rarr;</button>
        </div>
        <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-8 rounded-3xl border border-purple-500/10">
          <h3 className="text-xl font-bold mb-2">Commerce Notes</h3>
          <p className="text-sm text-muted-foreground mb-4">Accountancy, Business Studies, and Economics.</p>
          <button className="text-sm font-bold text-primary hover:underline">Explore Commerce &rarr;</button>
        </div>
        <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-8 rounded-3xl border border-amber-500/10">
          <h3 className="text-xl font-bold mb-2">Arts Notes</h3>
          <p className="text-sm text-muted-foreground mb-4">History, Geography, and Political Science.</p>
          <button className="text-sm font-bold text-primary hover:underline">Explore Arts &rarr;</button>
        </div>
      </section>
    </main>
  );
}
