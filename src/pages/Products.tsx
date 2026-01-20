import { useState, useMemo } from "react";
import { Grid3X3, List } from "lucide-react";
import ProductCard from "@/components/cards/ProductCard";
import { ProductFilters, ActiveFilters } from "@/components/products/ProductFilters";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import productsData from "@/data/products.json";

type SortOption = "featured" | "name-asc" | "name-desc";

/* 🔁 Shuffle helper */
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const Products = () => {
  const [activeFilters, setActiveFilters] = useState({
    crops: [] as string[],
    problems: [] as string[],
    application: [] as string[],
  });

  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const headerSection = useScrollAnimation();

  const handleFilterChange = (
    type: "crops" | "problems" | "application",
    value: string
  ) => {
    setActiveFilters((prev) => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value],
    }));
  };

  const clearFilters = () => {
    setActiveFilters({ crops: [], problems: [], application: [] });
  };

  const problemKeywords: Record<string, string[]> = {
    Pests: ["pest", "aphid", "mite", "borer"],
    Fungus: ["fungal", "rust", "blight", "rot"],
    Growth: ["growth", "weak", "nutrient"],
    LeafIssues: ["leaf", "yellow", "curl"],
    FruitIssues: ["fruit", "drop"],
    RootProblems: ["root", "soil"],
  };

  /* 🔥 FILTER + RANDOMIZE */
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    /* Filter by crops */
    if (activeFilters.crops.length > 0) {
      result = result.filter((product) =>
        activeFilters.crops.some((crop) =>
          product.suitableCrops.some((c) =>
            c.toLowerCase().includes(crop.toLowerCase())
          )
        )
      );
    }

    /* Filter by problems */
    if (activeFilters.problems.length > 0) {
      result = result.filter((product) =>
        activeFilters.problems.some((problem) => {
          const keywords = problemKeywords[problem] || [problem.toLowerCase()];
          return keywords.some((k) =>
            product.problemsSolved.some((p) =>
              p.toLowerCase().includes(k)
            )
          );
        })
      );
    }

    /* Filter by application */
    if (activeFilters.application.length > 0) {
      result = result.filter((product) =>
        activeFilters.application.includes(product.applicationType)
      );
    }

    /* 🔀 RANDOMIZE AFTER FILTERING */
    result = shuffleArray(result);

    /* Optional sorting */
    if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [activeFilters, sortBy]);

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">
        {/* Header */}
        <div
          ref={headerSection.ref}
          className={`mb-8 ${
            headerSection.isVisible ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Our Products
          </h1>
          <p className="text-muted-foreground">
            Organic solutions for every crop problem
          </p>
        </div>

        <div className="flex gap-8">
          {/* Filters */}
          <ProductFilters
            filters={{ crops: [], problems: [], application: [] }}
            activeFilters={activeFilters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
          />

          {/* Products */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-muted-foreground">
                {filteredProducts.length} products found
              </span>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border rounded px-3 py-2"
              >
                <option value="featured">Featured</option>
                <option value="name-asc">Name A-Z</option>
                <option value="name-desc">Name Z-A</option>
              </select>
            </div>

            {filteredProducts.length > 0 ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                    : "space-y-4"
                }
              >
                {filteredProducts.map((product, i) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    listView={viewMode === "list"}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p>No products found</p>
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
