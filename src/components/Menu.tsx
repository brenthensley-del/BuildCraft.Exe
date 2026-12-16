import { useState } from 'react';
import { Build, categories, difficulties } from '../data/builds';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, Hammer, Sword, Home, TreePine, Castle, Ship, Wrench, Sparkles, Wheat, Mountain, Palette } from 'lucide-react';

interface MenuProps {
  builds: Build[];
  onSelectBuild: (build: Build) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Houses': <Home className="w-4 h-4" />,
  'Castles & Forts': <Castle className="w-4 h-4" />,
  'Farms & Animals': <Wheat className="w-4 h-4" />,
  'Redstone': <Wrench className="w-4 h-4" />,
  'Decoration': <Palette className="w-4 h-4" />,
  'Transportation': <Ship className="w-4 h-4" />,
  'Monuments': <Mountain className="w-4 h-4" />,
  'Underground': <Mountain className="w-4 h-4" />,
  'Fantasy': <Sparkles className="w-4 h-4" />,
};

const categoryEmojis: Record<string, string> = {
  'Houses': '🏠',
  'Castles & Forts': '🏰',
  'Farms & Animals': '🌾',
  'Redstone': '⚙️',
  'Decoration': '🎨',
  'Transportation': '🚂',
  'Monuments': '🗿',
  'Underground': '⛏️',
  'Fantasy': '✨',
};

const difficultyColors: Record<string, string> = {
  'Beginner': 'bg-green-500/20 text-green-300 border-green-500/30',
  'Intermediate': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Advanced': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Expert': 'bg-red-500/20 text-red-300 border-red-500/30',
};

export default function Menu({ builds, onSelectBuild }: MenuProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredBuilds = builds.filter(build => {
    const matchesSearch = build.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      build.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || build.category === selectedCategory;
    const matchesDifficulty = !selectedDifficulty || build.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="pt-8 pb-6 px-4"
      >
        <div className="max-w-6xl mx-auto text-center">
          {/* Title with pixel art style */}
          <div className="mb-2">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 drop-shadow-lg"
                style={{ textShadow: '0 0 40px rgba(74, 222, 128, 0.3)' }}>
                ⛏️ BUILD
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500"
                style={{ textShadow: '0 0 40px rgba(251, 191, 36, 0.3)' }}>
                CRAFT
              </span>
            </h1>
          </div>
          <p className="text-gray-300 text-lg md:text-xl font-medium mt-3">
            {builds.length} Step-by-Step Minecraft Building Guides
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Hammer className="w-4 h-4 text-amber-400" />
            <span className="text-amber-400/80 text-sm font-mono">Follow along & build amazing structures</span>
            <Hammer className="w-4 h-4 text-amber-400" />
          </div>
        </div>
      </motion.header>

      {/* Search & Filter Bar */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="max-w-6xl mx-auto px-4 mb-8"
      >
        <div className="bg-gray-800/60 backdrop-blur-md rounded-2xl border border-gray-700/50 p-4 shadow-xl">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search builds..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-900/60 border border-gray-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 transition-all"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
                showFilters || selectedCategory || selectedDifficulty
                  ? 'bg-green-600/30 border border-green-500/50 text-green-300'
                  : 'bg-gray-900/60 border border-gray-600/50 text-gray-300 hover:border-gray-500'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              {(selectedCategory || selectedDifficulty) && (
                <span className="bg-green-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {(selectedCategory ? 1 : 0) + (selectedDifficulty ? 1 : 0)}
                </span>
              )}
              <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Filter Options */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-700/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Category Filter */}
                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Category</label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                            !selectedCategory
                              ? 'bg-green-600/30 text-green-300 border border-green-500/50'
                              : 'bg-gray-700/50 text-gray-400 border border-gray-600/50 hover:text-gray-200'
                          }`}
                        >
                          All
                        </button>
                        {categories.filter(c => c !== 'All').map(cat => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                              selectedCategory === cat
                                ? 'bg-green-600/30 text-green-300 border border-green-500/50'
                                : 'bg-gray-700/50 text-gray-400 border border-gray-600/50 hover:text-gray-200'
                            }`}
                          >
                            {categoryIcons[cat]}
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Difficulty Filter */}
                    <div>
                      <label className="text-gray-400 text-sm font-medium mb-2 block">Difficulty</label>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => setSelectedDifficulty(null)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                            !selectedDifficulty
                              ? 'bg-green-600/30 text-green-300 border border-green-500/50'
                              : 'bg-gray-700/50 text-gray-400 border border-gray-600/50 hover:text-gray-200'
                          }`}
                        >
                          All
                        </button>
                        {difficulties.map(diff => (
                          <button
                            key={diff}
                            onClick={() => setSelectedDifficulty(diff === selectedDifficulty ? null : diff)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                              selectedDifficulty === diff
                                ? difficultyColors[diff]
                                : 'bg-gray-700/50 text-gray-400 border-gray-600/50 hover:text-gray-200'
                            }`}
                          >
                            {diff}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Build Count */}
      <div className="max-w-6xl mx-auto px-4 mb-4">
        <p className="text-gray-400 text-sm">
          Showing <span className="text-green-400 font-bold">{filteredBuilds.length}</span> of {builds.length} builds
        </p>
      </div>

      {/* Build Grid */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredBuilds.map((build, index) => (
            <motion.button
              key={build.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectBuild(build)}
              className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5 text-left hover:border-green-500/50 hover:bg-gray-800/70 transition-all duration-300 shadow-lg hover:shadow-green-500/10 hover:shadow-xl overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/0 to-emerald-500/0 group-hover:from-green-500/5 group-hover:to-emerald-500/5 transition-all duration-300 rounded-2xl" />

              {/* Content */}
              <div className="relative z-10">
                {/* Emoji & Category */}
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{categoryEmojis[build.category] || '🏗️'}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${difficultyColors[build.difficulty]}`}>
                    {build.difficulty}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-white font-bold text-lg mb-1 group-hover:text-green-300 transition-colors">
                  {build.name}
                </h3>

                {/* Category & Size */}
                <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-2">
                  {build.category} • {build.size}
                </p>

                {/* Description */}
                <p className="text-gray-400 text-sm line-clamp-2 leading-relaxed">
                  {build.description}
                </p>

                {/* Steps count & time */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                    {build.steps.length} steps
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-xs">
                    <span className="inline-block w-2 h-2 bg-amber-500 rounded-full"></span>
                    {build.timeEstimate}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {filteredBuilds.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-400 text-lg">No builds found matching your criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory(null); setSelectedDifficulty(null); }}
              className="mt-4 px-4 py-2 bg-green-600/30 text-green-300 rounded-lg border border-green-500/50 hover:bg-green-600/50 transition-all"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 mt-12 text-center">
        <div className="border-t border-gray-700/50 pt-6">
          <p className="text-gray-500 text-sm">
            ⛏️ Happy Building! Click any build to see step-by-step instructions.
          </p>
        </div>
      </footer>
    </div>
  );
}
